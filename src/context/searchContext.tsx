import { createContext, useContext, useState } from 'react';

const SearchContext = createContext({} as any);

export const SearchProvider = ({ children }: any) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <SearchContext.Provider value={{ searchTerm, setSearchTerm }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);
