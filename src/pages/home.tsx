import { FunctionComponent } from "react";
import { Container, Title, Button, Group, Stack } from "@mantine/core";
import { useNavigate } from "react-router";

// light mode?

export const Home: FunctionComponent = () => {
    const navigate = useNavigate();

    return (
        <div style={{ backgroundColor: '#c92a2a', minHeight: '100vh' }}>
            <Container size="sm" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Stack align="center" gap="xl">
                    <Title order={1} size="4rem" c="#f8f9fa">
                        MARVEL COMICS
                    </Title>
                    <Group>
                        <Button 
                            size="lg" 
                            color="#424242"
                            onClick={() => navigate('/characters')}
                        >
                            Characters
                        </Button>
                        <Button 
                            size="lg" 
                            color="#fcc419"
                            onClick={() => navigate('/comics')}
                        >
                            Comics
                        </Button>
                    </Group>
                </Stack>
            </Container>
        </div>
    );
}