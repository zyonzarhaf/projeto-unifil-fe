import { Menu, UnstyledButton, Group, Avatar, Text } from "@mantine/core";
import { IconLogout, IconUser } from "@tabler/icons-react";
import { useNavigate } from "react-router";

import { useAuth } from "@/ui/context/AuthProvider";

const UserProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Menu shadow="md" width={200}>
      <Menu.Target>
        <UnstyledButton>
          <Group gap="xs">
            <Avatar size="sm" color="white" variant="filled">
              <IconUser size={16} />
            </Avatar>
            <Text size="sm" c="white" visibleFrom="sm">
              {user?.name || "Usuário"}
            </Text>
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item leftSection={<IconUser size={14} />}>
          Perfil
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item 
          leftSection={<IconLogout size={14} />}
          onClick={handleLogout}
        >
          Sair
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserProfile;
