import { FunctionComponent, useState, useEffect } from "react";
import { getHighResImageUrl, marvelApi } from "../utils/marvelApi";
import { useQuery } from "@tanstack/react-query";
import { Card, Image, Text, Badge, Group, SimpleGrid, TextInput, Button, Loader, Center } from '@mantine/core';
import { useSearch } from "../context/searchContext";

export const Comics: FunctionComponent = () => {
    const { searchTerm, setSearchTerm } = useSearch();
    const [currentPage, setCurrentPage] = useState(0);

    useEffect(() => setCurrentPage(0), [searchTerm]);

    const { data, isLoading } = useQuery({
        queryKey: ['comics', currentPage, searchTerm],
        queryFn: () => marvelApi.getComics({
            limit: 20,
            offset: currentPage * 20,
            ...(searchTerm && { titleStartsWith: searchTerm })
        })
    });

    const comics = data?.data.results || [];

    if (isLoading) {
        return (
            <div style={{ padding: '75px' }}>
                <TextInput
                    placeholder="Search comics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.currentTarget.value)}
                    mb="md"
                    size="lg"
                />
                <Center mt="xl">
                    <Loader size="lg" />
                </Center>
            </div>
        );
    }

    return (
        <div style={{ padding: '75px' }}>
            <TextInput
                placeholder="Search comics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.currentTarget.value)}
                mb="md"
                size="lg"
            />
            <SimpleGrid cols={4} spacing='md'>
                {comics.map((comic: any) => (
                    <Card key={comic.id} padding='lg' radius='lg' shadow="md" withBorder>
                        <Card.Section>
                            <Image src={getHighResImageUrl(comic.thumbnail)} alt={comic.title} w="100%" h={200} fit="contain" radius="md" />
                        </Card.Section>
                        <Text fw={500} size="lg" c="dark" mt="md" ta="center">{comic.title}</Text>
                        <Group gap="xs" mt="xs" justify="center">
                            <Badge color="blue" size="sm">Pages: {comic.pageCount}</Badge>
                            <Badge color="green" size="sm">Series: {comic.series.name}</Badge>
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>

            <Group justify="center" mt="lg" gap="xs">
                <Button onClick={() => setCurrentPage(0)} disabled={currentPage === 0}>First</Button>
                <Button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0}>Previous</Button>
                
                <Button variant="outline" size="sm">Page {currentPage + 1}</Button>
                
                <Button onClick={() => setCurrentPage(p => p + 1)} disabled={comics.length < 20}>Next</Button>
                {currentPage > 0 && <Button onClick={() => setCurrentPage(p => p + 10)}>+10</Button>}
            </Group>
        </div>
    );
}