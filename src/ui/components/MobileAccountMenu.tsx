import { ActionIcon, Menu, Stack } from "@mantine/core";
import { IconDotsVertical, IconLogout, IconUser } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { useAuth } from "@/ui/context/useAuth";

import { InfiniteSelect } from "./InfiniteSelect";
import { ThemeToggle } from "./ThemeToggle";

type CtxProps = {
  hasOrganizacao: boolean;
  acessaBackoffice: boolean;
  organizacao: {
    options: { value: string; label: string }[];
    value: string | null;
    onChange: (val: string | null) => void;
    onSearchChange: (val: string) => void;
    infiniteScroll: {
      hasMore: boolean;
      isLoading: boolean;
      loadMore: () => void;
    };
  };
  projeto: {
    options: { value: string; label: string }[];
    value: string | null;
    onChange: (val: string | null) => void;
    onSearchChange: (val: string) => void;
    infiniteScroll: {
      hasMore: boolean;
      isLoading: boolean;
      loadMore: () => void;
    };
  };
};

type MobileAccountMenuProps = {
  ctx: CtxProps;
};

export const MobileAccountMenu = ({ ctx }: MobileAccountMenuProps) => {
  const navigate = useNavigate();
  const { logoutMutation } = useAuth();
  const [opened, setOpened] = useState(false);

  const close = () => setOpened(false);

  const handleViewProfile = () => {
    close();
    navigate("/perfil");
  };

  const handleLogout = () => {
    close();
    logoutMutation.mutate();
  };

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      width={250}
      position="bottom-end"
      closeOnItemClick={false}
      closeOnClickOutside
    >
      <Menu.Target>
        <ActionIcon variant="filled" size="lg" aria-label="Menu">
          <IconDotsVertical size={18} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        {!ctx.acessaBackoffice && (
          <>
            <Menu.Label>Contexto</Menu.Label>
            <Stack gap="xs" px="sm" pb="xs">
              <InfiniteSelect
                placeholder="Organização"
                data={ctx.organizacao.options}
                value={ctx.organizacao.value}
                onChange={ctx.organizacao.onChange}
                onSearchChange={ctx.organizacao.onSearchChange}
                infiniteScroll={ctx.organizacao.infiniteScroll}
              />
              {ctx.hasOrganizacao && (
                <InfiniteSelect
                  placeholder="Projeto"
                  data={ctx.projeto.options}
                  value={ctx.projeto.value}
                  onChange={ctx.projeto.onChange}
                  onSearchChange={ctx.projeto.onSearchChange}
                  infiniteScroll={ctx.projeto.infiniteScroll}
                />
              )}
            </Stack>
            <Menu.Divider />
          </>
        )}
        <ThemeToggle variant="menu-item" />
        <Menu.Item
          leftSection={<IconUser size={14} />}
          onClick={handleViewProfile}
        >
          Editar perfil
        </Menu.Item>
        <Menu.Item
          color="red"
          leftSection={<IconLogout size={14} />}
          onClick={handleLogout}
        >
          Sair
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
