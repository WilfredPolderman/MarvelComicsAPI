import { FunctionComponent } from "react";
import { getHighResImageUrl, marvelApi, MarvelComic, MarvelResponse } from "../utils/marvelApi";
import { useQuery } from "@tanstack/react-query";
import { Card, Image, Text, Badge, Group, SimpleGrid} from '@mantine/core';
    
export const Comics: FunctionComponent = () => {
    const { data } = useQuery<MarvelResponse<MarvelComic>>({
        queryKey: ['comics'],
        queryFn: () => marvelApi.getComics({
            limit: 20,
            orderBy: 'title'
        })
    });

    const comics = data?.data.results || []

    return (
        <SimpleGrid cols={4} spacing='md'>
            {comics.map(comic => (
                <Card key={comic.id} padding='lg' radius='lg' shadow="md" withBorder>
                    <Card.Section>
                            <Image
                                src={getHighResImageUrl(comic.thumbnail)}
                                alt={comic.title}
                                radius="md"
                                w='auto'
                                h={200}
                                fit="cover"
                            />
                    </Card.Section>

                    <Group justify="center">
                            <Text fw={500} size="lg">{comic.title}</Text>
                            <Badge bg='blue'>${comic.prices[0]?.price || 'N/A'}</Badge>
                    </Group>

                    <Group>
                            <Text size="sm" c="dimmed" mb="xs" ta='center'>
                                {comic.description || "No description available"}
                            </Text>
                    </Group>

                    <Group justify="center">
                        <Badge color="green" size="lg">{comic.series.name} comics</Badge>
                        <Badge color="red" size="lg">{comic.pageCount} series</Badge>
                    </Group>
                </Card>
            ))}
        </SimpleGrid>
    );
}