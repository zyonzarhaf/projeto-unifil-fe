import {
  ActionIcon,
  AppShell,
  Box,
  Group,
  ScrollArea,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Outlet } from "react-router";

import DesktopAccountMenu from "@/ui/components/DesktopAccountMenu";
import Logo from "@/ui/components/Logo";
import MobileAccountMenu from "@/ui/components/MobileAccountMenu";
import { filterLinks } from "@/ui/components/nav/helpers";
import { groups, links } from "@/ui/components/nav/links";
import NavLinks from "@/ui/components/nav/NavLinks";
import type { FlatLinkDef } from "@/ui/components/nav/types";
import ThemeToggle from "@/ui/components/ThemeToggle";
import { useAuth } from "@/ui/context";
import usePermissions from "@/ui/hooks/usePermissions";

const MainLayout = () => {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  const { can } = usePermissions();
  const auth = useAuth();
  const me = auth.data?.items[0];

  const isVisible = (link: FlatLinkDef) => {
    if (link.requiresOrganizacao && !me?.organizacaoId) return false;
    if (link.requiresProjeto && !me?.projetoId) return false;
    if (link.requiredPermissions.length > 0) return can(link.requiredPermissions);
    return true;
  };

  const visible = filterLinks(links, isVisible);
  const showNavbar = visible.length > 0;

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
                {(mobileOpened || desktopOpened)
                  ? <IconChevronLeft size={20} />
                  : <IconChevronRight size={20} />}
              </ActionIcon>
            )}
            <Logo />
          </Group>
          <Group wrap="nowrap" gap="sm">
            <Box visibleFrom="sm">
              <Group wrap="nowrap" gap="sm">
                <ThemeToggle />
                <DesktopAccountMenu />
              </Group>
            </Box>
            <Box hiddenFrom="sm">
              <MobileAccountMenu />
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
            <NavLinks links={visible} groups={groups} />
          </AppShell.Section>
        </AppShell.Navbar>
      )}

      <AppShell.Main bg="var(--mantine-color-body)">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default MainLayout;
