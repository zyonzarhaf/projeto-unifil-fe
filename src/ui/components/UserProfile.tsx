import { Avatar, Group, Menu, Text, UnstyledButton } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconLogout, IconUser } from "@tabler/icons-react";
import { NavLink } from "react-router";

import { useAuthenticationService } from "@/features/usuarios/ui/hooks";
import { useAuth } from "@/ui/context";

const UserProfile = () => {
  const auth = useAuth();
  const { logoutMutation } = useAuthenticationService();
  const usuario = auth.data?.items[0]?.usuario;

  return (
    <Menu shadow="md" width={200}>
      <Menu.Target>
        <UnstyledButton>
          <Group gap="xs">
            <Avatar size="sm" color="white">
              <IconUser size={16} />
            </Avatar>
            <Text size="sm" fw={700} c="white" visibleFrom="sm">
              {usuario?.nome ?? "Usuário"}
            </Text>
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item leftSection={<IconUser size={14} />} component={NavLink} to="/perfil">
          Perfil
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          leftSection={<IconLogout size={14} />}
          onClick={() =>
            modals.openConfirmModal({
              title: "Sair",
              children: <Text size="sm">Deseja realmente sair?</Text>,
              labels: { confirm: "Sair", cancel: "Cancelar" },
              confirmProps: { color: "red" },
              onConfirm: () => logoutMutation.mutate(),
            })
          }
        >
          {logoutMutation.isPending ? "Saindo..." : "Sair"}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserProfile;
