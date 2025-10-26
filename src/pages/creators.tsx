import { FunctionComponent, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { marvelApi, getHighResImageUrl } from "../utils/marvelApi";
import { Card, Image, Text, Badge, Group, SimpleGrid, TextInput, Button, Loader, Center } from '@mantine/core';
import { useSearch } from "../context/searchContext";

export const Creators: FunctionComponent = () => {
    const { searchTerm, setSearchTerm } = useSearch();
    const [currentPage, setCurrentPage] = useState(0);
    
    useEffect(() => setCurrentPage(0), [searchTerm]);
    
    const { data, isLoading } = useQuery({
        queryKey: ['creators', currentPage, searchTerm],
        queryFn: () => marvelApi.getCreators({
            limit: 20,
            offset: currentPage * 20,
            ...(searchTerm && { nameStartsWith: searchTerm })
        })
    });

    const creators = data?.data.results || [];
    
    if (creators.length > 0) {
        console.log('Creator data:', creators[0]);
        console.log('Creator keys:', Object.keys(creators[0]));
    }

    if (isLoading) {
        return (
            <div style={{ padding: '75px' }}>
                <TextInput
                    placeholder="Search creators..."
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
                placeholder="Search creators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.currentTarget.value)}
                mb="md"
                size="lg"
            />
            <SimpleGrid cols={4} spacing='md'>
                {creators.map((creator: any) => (
                    <Card key={creator.id} padding='lg' radius='lg' shadow="md" withBorder>
                        <Card.Section>
                            <Image src={getHighResImageUrl(creator.thumbnail)} alt={`${creator.firstName || ''} ${creator.lastName || ''}`.trim()} w="100%" h={200} fit="contain" radius="md" />
                        </Card.Section>
                        <Text fw={500} size="lg" c="dark" mt="md" ta="center">
                            {`${creator.firstName || ''} ${creator.lastName || ''}`.trim() || creator.fullName || 'Unknown Creator'}
                        </Text>
                        <Group gap="xs" mt="xs" justify="center">
                            <Badge color="blue" size="sm">Comics: {creator.comics.available}</Badge>
                            <Badge color="green" size="sm">Series: {creator.series.available}</Badge>
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>
            
            <Group justify="center" mt="lg" gap="xs">
                <Button onClick={() => setCurrentPage(0)} disabled={currentPage === 0}>First</Button>
                <Button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0}>Previous</Button>
                
                <Button variant="outline" size="sm">Page {currentPage + 1}</Button>
                
                <Button onClick={() => setCurrentPage(p => p + 1)} disabled={creators.length < 20}>Next</Button>
                {currentPage > 0 && <Button onClick={() => setCurrentPage(p => p + 10)}>+10</Button>}
            </Group>
        </div>
    );
}