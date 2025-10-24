//md5 word verplicht vanuit de Marvel API, anders zou dit niet werken
import { md5 } from 'js-md5';

const CONFIG = {
  BASE_URL: 'https://gateway.marvel.com/v1/public',
  PUBLIC_KEY: '5fa097561766cfd819e159a389e1bde5',
  PRIVATE_KEY: '721a2cd40e39664f0e678a381dd6e38983300abd',
};

let lastRequest = 0;
const delay = async () => {
  const now = Date.now();
  if (now - lastRequest < 350) {
    await new Promise(resolve => setTimeout(resolve, 350));
  }
  lastRequest = Date.now();
};

const buildUrl = (endpoint: string, params: Record<string, string> = {}) => {
  const ts = Date.now().toString();
  const hash = md5(ts + CONFIG.PRIVATE_KEY + CONFIG.PUBLIC_KEY);
  
  const allParams = {
    ts,
    apikey: CONFIG.PUBLIC_KEY,
    hash,
    ...params
  };
  
  const searchParams = new URLSearchParams(allParams);
  return `${CONFIG.BASE_URL}${endpoint}?${searchParams}`;
};

const fetchApi = async (url: string) => {
  await delay();
  const response = await fetch(url);
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
};

export interface MarvelResponse<T> {
  code: number;
  status: string;
  data: {
    offset: number;
    limit: number;
    total: number;
    count: number;
    results: T[];
  };
}

export interface MarvelCharacter {
  id: number;
  name: string;
  description: string;
  thumbnail: {
    path: string;
    extension: string;
  };
  comics: {
    available: number;
  };
  series: {
    available: number;
  };
}

export interface MarvelComic {
  id: number;
  title: string;
  description: string | null;
  thumbnail: {
    path: string;
    extension: string;
  };
  pageCount: number;
  series: {
    name: string;
  };
  dates: Array<{
    type: string;
    date: string;
  }>;
  prices: Array<{
    type: string;
    price: number;
  }>;
}

export interface MarvelCreator {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  thumbnail: {
    path: string;
    extension: string;
  };
  comics: {
    available: number;
  };
  series: {
    available: number;
  };
}

export const marvelApi = {
  async getCharacters(params: {
    limit?: number;
    offset?: number;
    nameStartsWith?: string;
    orderBy?: string;
  } = {}) {
    const apiParams: Record<string, string> = {
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      ...(params.nameStartsWith && { nameStartsWith: params.nameStartsWith }),
      ...(params.orderBy && { orderBy: params.orderBy }),
    };
    
    return fetchApi(buildUrl('/characters', apiParams));
  },

  async getComics(params: {
    limit?: number;
    offset?: number;
    titleStartsWith?: string;
    orderBy?: string;
    format?: string;
    hasDigitalIssue?: boolean;
  } = {}) {
    const apiParams: Record<string, string> = {
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      ...(params.titleStartsWith && { titleStartsWith: params.titleStartsWith }),
      ...(params.orderBy && { orderBy: params.orderBy }),
      ...(params.format && { format: params.format }),
      ...(params.hasDigitalIssue !== undefined && { hasDigitalIssue: params.hasDigitalIssue.toString() }),
    };
    
    return fetchApi(buildUrl('/comics', apiParams));
  },

  async getCreators(params: {
    limit?: number;
    offset?: number;
    nameStartsWith?: string;
    orderBy?: string;
  } = {}) {
    const apiParams: Record<string, string> = {
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      ...(params.nameStartsWith && { nameStartsWith: params.nameStartsWith }),
      ...(params.orderBy && { orderBy: params.orderBy }),
    };
    
    return fetchApi(buildUrl('/creators', apiParams));
  }
};

export const getHighResImageUrl = (thumbnail: { path: string; extension: string }) => {
  return `${thumbnail.path}/portrait_uncanny.${thumbnail.extension}`;
};