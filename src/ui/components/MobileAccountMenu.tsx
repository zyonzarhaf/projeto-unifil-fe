import { ActionIcon, Menu } from "@mantine/core";
import {
  IconDotsVertical,
  IconLogout,
  IconUser,
} from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { useAuthenticationService } from "@/features/auth/ui/hooks";

import ThemeToggle from "./ThemeToggle";

const MobileAccountMenu = () => {
  const navigate = useNavigate();
  const { logoutMutation } = useAuthenticationService({
    onLogoutSuccess: () => navigate("/"),
  });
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
        <ActionIcon
          variant="filled"
          size="lg"
          radius="md"
          aria-label="Menu"
        >
          <IconDotsVertical size={18} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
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

export default MobileAccountMenu;
