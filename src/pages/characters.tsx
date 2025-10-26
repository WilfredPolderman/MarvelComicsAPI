import { FunctionComponent, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { marvelApi, getHighResImageUrl } from "../utils/marvelApi";
import { Card, Image, Text, Badge, Group, SimpleGrid, TextInput, Button, Loader, Center } from '@mantine/core';
import { useSearch } from "../context/searchContext";

export const Characters: FunctionComponent = () => {
    const { searchTerm, setSearchTerm } = useSearch();
    const [currentPage, setCurrentPage] = useState(0);

    useEffect(() => setCurrentPage(0), [searchTerm]);

    const { data, isLoading } = useQuery({
        queryKey: ['characters', currentPage, searchTerm],
        queryFn: () => marvelApi.getCharacters({
            limit: 20,
            offset: currentPage * 20,
            ...(searchTerm && { nameStartsWith: searchTerm })
        })
    });

    const characters = data?.data.results || [];

    if (isLoading) {
        return (
            <div style={{ padding: '75px' }}>
                <TextInput
                    placeholder="Search characters..."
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
                placeholder="Search characters..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.currentTarget.value)}
                mb="md"
                size="lg"
            />

            <SimpleGrid cols={4} spacing='md'>
                {characters.map((character: any) => (
                    <Card key={character.id} padding='lg' radius='lg' shadow="md" withBorder>
                        <Card.Section>
                            <Image src={getHighResImageUrl(character.thumbnail)} alt={character.name} w="100%" h={200} fit="contain" radius="md" />
                        </Card.Section>
                        <Text fw={500} size="lg" c="dark" mt="md" ta="center">{character.name}</Text>
                        <Group gap="xs" mt="xs" justify="center">
                            <Badge color="blue" size="sm">Comics: {character.comics.available}</Badge>
                            <Badge color="green" size="sm">Series: {character.series.available}</Badge>
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>

            <Group justify="center" mt="lg" gap="xs">
                <Button onClick={() => setCurrentPage(0)} disabled={currentPage === 0}>First</Button>
                <Button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0}>Previous</Button>
                
                <Button variant="outline" size="sm">Page {currentPage + 1}</Button>
                
                <Button onClick={() => setCurrentPage(p => p + 1)} disabled={characters.length < 20}>Next</Button>
                {currentPage > 0 && <Button onClick={() => setCurrentPage(p => p + 10)}>+10</Button>}
            </Group>
        </div>
    );
}