import { Avatar, Divider, Loader, Menu } from "@mantine/core";
import {
  IconAlertTriangle,
  IconLogout,
  IconUser,
} from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { useAuthenticationService } from "@/features/auth/ui/hooks";
import { useAuth } from "@/ui/context";

const DesktopAccountMenu = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const { logoutMutation } = useAuthenticationService({
    onLogoutSuccess: () => navigate("/"),
  });
  const [opened, setOpened] = useState(false);

  const me = auth.data?.items[0];
  const close = () => setOpened(false);

  const handleViewProfile = () => {
    close();
    navigate("/perfil");
  };

  const handleLogout = () => {
    close();
    logoutMutation.mutate();
  };

  if (auth.isPending) return <Loader size={18} />;
  if (auth.isError) return <IconAlertTriangle size={18} />;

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
          style={{ cursor: "pointer" }}
        >
          <IconUser size={18} />
        </Avatar>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>
          {me?.usuarioNome ?? "Usuário"}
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
