import { FunctionComponent } from "react";
import { useQuery } from "@tanstack/react-query";
import { marvelApi, MarvelResponse, MarvelCharacter, getHighResImageUrl } from "../utils/marvelApi";
import { Card, Image, Text, Badge, Group, SimpleGrid} from '@mantine/core';

export const Characters: FunctionComponent = () => {
    const { data } = useQuery<MarvelResponse<MarvelCharacter>>({
        queryKey: ['characters'],
        queryFn: () => marvelApi.getCharacters({
            limit: 20,
            orderBy: 'name'
        })
    });

    const characters = data?.data.results || []

    return (
        <SimpleGrid cols={4} spacing='md'>
            {characters.map(character => (
                <Card key={character.id} padding='lg' radius='lg' shadow="md" withBorder>
                    <Card.Section>
                            <Image
                                src={getHighResImageUrl(character.thumbnail)}
                                alt={character.name}
                                radius="md"
                                w='auto'
                                h={200}
                                fit="cover"
                            />
                    </Card.Section>

                    <Group justify="center">
                            <Text fw={500} size="lg">{character.name}</Text>
                    </Group>

                    <Group>
                            <Text size="sm" c="dimmed" mb="xs" ta='center'>
                                {character.description || "No description available"}
                            </Text>
                    </Group>

                    <Group justify="center">
                        <Badge color="green" size="lg">{character.comics.available} comics</Badge>
                        <Badge color="red" size="lg">{character.series.available} series</Badge>
                    </Group>
                </Card>
            ))}
        </SimpleGrid>
    );
}