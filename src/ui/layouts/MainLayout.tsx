import {
  ActionIcon,
  AppShell,
  Box,
  Burger,
  Group,
  ScrollArea,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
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
  // Celular: o painel abre por cima da página. Desktop: o painel fica sempre
  // visível e recolhe para uma faixa de ícones, com a seta dentro dele
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] =
    useDisclosure();
  const [recolhido, { toggle: alternarRecolhido }] = useDisclosure(false);
  // Breakpoint sm do Mantine; abaixo dele não há faixa de ícones
  const ehDesktop = useMediaQuery("(min-width: 48em)");
  const emFaixa = recolhido && ehDesktop;
  const ctx = useAppView();

  const showNavbar = ctx.visibleLinks.length > 0;

  return (
    <AppShell
      layout="default"
      padding="md"
      header={{ height: 60 }}
      {...(showNavbar && {
        navbar: {
          width: { sm: emFaixa ? 64 : 284 },
          breakpoint: "sm",
          collapsed: { mobile: !mobileOpened },
        },
      })}
    >
      <AppShell.Header>
        <Group h="100%" px="lg" wrap="nowrap" justify="space-between">
          <Group wrap="nowrap" gap="sm">
            {showNavbar && (
              <Burger
                opened={mobileOpened}
                onClick={toggleMobile}
                hiddenFrom="sm"
                size="sm"
                aria-label="Abrir menu"
              />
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
        <AppShell.Navbar p={emFaixa ? "xs" : "md"}>
          <AppShell.Section mb="xs">
            <Group justify={emFaixa ? "center" : "flex-end"}>
              <ActionIcon
                variant="subtle"
                visibleFrom="sm"
                onClick={alternarRecolhido}
                aria-label={recolhido ? "Expandir menu" : "Recolher menu"}
                title={recolhido ? "Expandir menu" : "Recolher menu"}
              >
                {recolhido ? (
                  <IconChevronRight size={20} />
                ) : (
                  <IconChevronLeft size={20} />
                )}
              </ActionIcon>
              <ActionIcon
                variant="subtle"
                hiddenFrom="sm"
                onClick={closeMobile}
                aria-label="Fechar menu"
              >
                <IconChevronLeft size={20} />
              </ActionIcon>
            </Group>
          </AppShell.Section>
          <AppShell.Section
            grow
            component={ScrollArea}
            scrollbarSize={6}
            offsetScrollbars={!emFaixa}
          >
            <NavLinks
              links={ctx.visibleLinks}
              groups={ctx.groups}
              recolhido={emFaixa}
              aoNavegar={closeMobile}
            />
          </AppShell.Section>
        </AppShell.Navbar>
      )}

      <AppShell.Main bg="var(--app-bg)">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};
