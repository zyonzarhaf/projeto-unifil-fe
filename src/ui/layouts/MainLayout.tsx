import { ActionIcon, AppShell, Box, Group, ScrollArea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Outlet } from "react-router";

import { DesktopAccountMenu } from "@/ui/components/DesktopAccountMenu";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { MobileAccountMenu } from "@/ui/components/MobileAccountMenu";
import { NavLinks } from "@/ui/components/nav/NavLinks";
import { ThemeToggle } from "@/ui/components/ThemeToggle";
import { useAppView } from "@/ui/components/useAppView";

const headerSelectStyles = {
  input: {
    backgroundColor: "var(--app-ctx-switcher-bg)",
    border: "2px solid var(--app-border)",
  },
};

export const MainLayout = () => {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  const ctx = useAppView();

  const showNavbar = ctx.visibleLinks.length > 0;

  return (
    <AppShell
      layout="default"
      padding="md"
      header={{ height: 60 }}
      {...(showNavbar && {
        navbar: {
          width: { sm: 284 },
          breakpoint: "sm",
          collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
        },
      })}
    >
      <AppShell.Header>
        <Group h="100%" px="lg" wrap="nowrap" justify="space-between">
          <Group wrap="nowrap" gap="sm">
            {showNavbar && (
              <ActionIcon
                variant="subtle"
                onClick={() => {
                  toggleMobile();
                  toggleDesktop();
                }}
                aria-label="Recolher menu"
              >
                {mobileOpened || desktopOpened ? (
                  <IconChevronLeft size={20} />
                ) : (
                  <IconChevronRight size={20} />
                )}
              </ActionIcon>
            )}
            {!ctx.acessaBackoffice && (
              <Group visibleFrom="sm" wrap="nowrap" gap="sm">
                <InfiniteSelect
                  placeholder="Organização"
                  styles={headerSelectStyles}
                  data={ctx.organizacao.options}
                  value={ctx.organizacao.value}
                  onChange={ctx.organizacao.onChange}
                  onSearchChange={ctx.organizacao.onSearchChange}
                  infiniteScroll={ctx.organizacao.infiniteScroll}
                />
                {ctx.hasOrganizacao && (
                  <InfiniteSelect
                    placeholder="Projeto"
                    styles={headerSelectStyles}
                    data={ctx.projeto.options}
                    value={ctx.projeto.value}
                    onChange={ctx.projeto.onChange}
                    onSearchChange={ctx.projeto.onSearchChange}
                    infiniteScroll={ctx.projeto.infiniteScroll}
                  />
                )}
              </Group>
            )}
          </Group>
          <Group wrap="nowrap" gap="sm">
            <Box visibleFrom="sm">
              <Group wrap="nowrap" gap="sm">
                <ThemeToggle />
                <DesktopAccountMenu />
              </Group>
            </Box>
            <Box hiddenFrom="sm">
              <MobileAccountMenu ctx={ctx} />
            </Box>
          </Group>
        </Group>
      </AppShell.Header>

      {showNavbar && (
        <AppShell.Navbar p="md">
          <AppShell.Section
            grow
            component={ScrollArea}
            scrollbarSize={6}
            offsetScrollbars
          >
            <NavLinks links={ctx.visibleLinks} groups={ctx.groups} />
          </AppShell.Section>
        </AppShell.Navbar>
      )}

      <AppShell.Main bg="var(--app-bg)">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};
