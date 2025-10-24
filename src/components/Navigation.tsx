import { FunctionComponent } from 'react';
import { AppShell, Group, Button } from '@mantine/core';
import { useNavigate, useLocation } from 'react-router';

interface NavigationProps {
  children: React.ReactNode;
}

export const Navigation: FunctionComponent<NavigationProps> = ({ children }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navItems = [
    { path: '/', label: 'Home'},
    { path: '/characters', label: 'Characters'},
    { path: '/comics', label: 'Comics'},
    { path: '/creators', label: 'Creators'},
  ];

  return (
    <AppShell header={{ height: 70 }} bg="#1a1b1e">
      <AppShell.Header bg="#c92a2a" p="md" bd="none">
        <Group justify="space-between" h="100%">
          <Button 
            variant="subtle"
            size="xl"
            fw={700}
            c="white"
            onClick={() => navigate('/')}
            p={0}
          >
            MARVEL COMICS
          </Button>
          
          <Group>
            {navItems.map(({ path, label }) => (
              <Button
                key={path}
                variant={pathname === path ? 'filled' : 'subtle'}
                color={pathname === path ? 'yellow' : 'gray'}
                onClick={() => navigate(path)}
                c={pathname === path ? 'dark' : 'white'}
              >
                {label}
              </Button>
            ))}
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Main bg="#1a1b1e" color="white" p="md">
        {children}
      </AppShell.Main>
    </AppShell>
  );
};