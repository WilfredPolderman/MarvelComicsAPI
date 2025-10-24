import { FunctionComponent } from "react";
import { Container, Title, Button, Group, Stack, Center } from "@mantine/core";
import { useNavigate } from "react-router";

export const Home: FunctionComponent = () => {
    const navigate = useNavigate();

    return (
        <Container size="sm" h="100vh">
            <Center h="100%">
                <Stack align="center" gap="xl">
                <Title
                    order={1}
                    size="4rem"
                    c="#f8f9fa"
                    ta="center"
                >
                    Welcome to Marvel Comics
                </Title>

                <Group>
                    <Button
                        size="lg"
                        color="#c92a2a"
                        onClick={() => navigate('/characters')}
                    >
                        Explore Characters
                    </Button>
                    <Button
                        size="lg"
                        color="#fcc419"
                        onClick={() => navigate('/comics')}
                        style={{ color: '#000000' }}
                    >
                        Browse Comics
                    </Button>
                    <Button
                        size="lg"
                        color="#24a005ff"
                        onClick={() => navigate('/creators')}
                        style={{ color: '#000000' }}
                    >
                        The creators
                    </Button>
                </Group>

                </Stack>
            </Center>
        </Container>
    );
}