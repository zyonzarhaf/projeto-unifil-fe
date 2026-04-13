import {
  AppShell,
  Burger,
  Group,
  ScrollArea,
  useMantineColorScheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet } from 'react-router';

import { NavLinks } from '@/ui/components';
import Logo from '@/ui/components/Logo';
import ThemeToggle from '@/ui/components/ThemeToggle';
import UserProfile from '@/ui/components/UserProfile';

const MainLayout = () => {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const [opened, { toggle }] = useDisclosure();

  const changeColorScheme = () => {
    setColorScheme(colorScheme === 'light' ? 'dark' : 'light')
  };

  return (
    <AppShell
      layout="default"
      padding="md"
      header={{
        height: 60
      }}
      navbar={{
        width: { sm: 356 },
        breakpoint: 'sm',
        collapsed: { mobile: !opened, desktop: !opened},
      }}
    >
      <AppShell.Header style={{
        background: "linear-gradient(to right, #003318, #006B30)"
      }}>
        <Group justify="space-between" h='100%' px="md" gap="xs">
          <Group h="100%">
            <Burger
              size="md"
              color="white"
              opened={opened}
              onClick={toggle}
            />
            <Logo />
          </Group>
          <Group gap="xs">
            <ThemeToggle
              colorScheme={colorScheme}
              onToggle={changeColorScheme} 
            />
            <UserProfile />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section pr="sm" grow component={ScrollArea}>
          <NavLinks />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main bg={colorScheme === 'light' ? 'gray.0' : 'dark.8'}>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default MainLayout;
