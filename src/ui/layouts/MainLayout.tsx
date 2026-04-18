import {
  AppShell,
  Burger,
  Group,
  ScrollArea,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Outlet } from "react-router";

import { NavLinks } from "@/ui/components";
import Logo from "@/ui/components/Logo";
import ThemeToggle from "@/ui/components/ThemeToggle";
import UserProfile from "@/ui/components/UserProfile";

const MainLayout = () => {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      layout="default"
      padding="md"
      header={{ height: 60 }}
      navbar={{
        width: { sm: 356 },
        breakpoint: "sm",
        collapsed: { mobile: !opened, desktop: !opened },
      }}
    >
      <AppShell.Header
        style={{
          background: "#1a1a1a",
          borderBottom: "var(--brutal-border)",
        }}
      >
        <Group justify="space-between" h="100%" px="md" gap="xs" c="white">
          <Group h="100%">
            <Burger size="md" color="white" opened={opened} onClick={toggle} />
            <Logo />
          </Group>
          <Group gap="xs">
            <ThemeToggle
              colorScheme={colorScheme}
              onToggle={() => setColorScheme(colorScheme === "light" ? "dark" : "light")}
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

      <AppShell.Main bg={colorScheme === "light" ? "white" : "dark.9"}>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default MainLayout;
