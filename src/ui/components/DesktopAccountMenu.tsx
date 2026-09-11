import { Avatar, Divider, Loader, Menu } from "@mantine/core";
import {
  IconAlertTriangle,
  IconLogout,
  IconUser,
} from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { useAuthentication } from "@/features/auth/ui/hooks";
import { useAuth } from "@/ui/context";

const DesktopAccountMenu = () => {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const { logoutMutation } = useAuthentication({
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

  if (isPending) return <Loader size={18} />;
  if (!user) return <IconAlertTriangle size={18} />;

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      width={250}
      position="bottom-end"
      transitionProps={{ transition: "pop-top-right" }}
      withinPortal
    >
      <Menu.Target>
        <Avatar
          size={32}
          radius="xl"
        >
          <IconUser size={18} />
        </Avatar>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>
          {user?.usuarioNome ?? "Usuário"}
        </Menu.Label>
        <Divider />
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

export default DesktopAccountMenu;
