import { ActionIcon, Button, Group, Paper, Select, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { IconX } from "@tabler/icons-react";

import type { TenantUsuario } from "@/application-services/TenantUsuarioRepository";

type Props = {
  membros: TenantUsuario[];
  availableUsuarios: TenantUsuario[];
  onAdd: (usuarioId: number) => void;
  onRemove: (usuarioId: number) => void;
  adding: boolean;
  removing: boolean;
};

const MembrosSection = ({ membros, availableUsuarios, onAdd, onRemove, adding, removing }: Props) => {
  const [selected, setSelected] = useState<string | null>(null);

  const selectData = availableUsuarios.map((u) => ({
    value: String(u.id),
    label: [u.nome, u.sobrenome].filter(Boolean).join(" ") || u.email || String(u.id),
  }));

  return (
    <Paper p="md" withBorder mb="lg">
      <Text fw={600} mb="sm">Membros do Projeto</Text>
      <Stack gap="xs" mb="md">
        {membros.map((m) => (
          <Group key={m.id} justify="space-between">
            <Text size="sm">{[m.nome, m.sobrenome].filter(Boolean).join(" ") || m.email}</Text>
            <ActionIcon
              variant="subtle"
              onClick={() =>
                modals.openConfirmModal({
                  title: "Remover membro",
                  children: <Text size="sm">Deseja remover este membro do projeto?</Text>,
                  labels: { confirm: "Remover", cancel: "Cancelar" },
                  confirmProps: { color: "red" },
                  onConfirm: () => onRemove(m.id),
                })
              }
              loading={removing}
              size="sm"
            >
              <IconX size={14} />
            </ActionIcon>
          </Group>
        ))}
        {membros.length === 0 && <Text size="sm" c="dimmed">Nenhum membro</Text>}
      </Stack>
      <Group>
        <Select
          placeholder="Selecionar usuário"
          data={selectData}
          value={selected}
          onChange={setSelected}
          searchable
          style={{ flex: 1 }}
        />
        <Button
          onClick={() => {
            if (selected) {
              onAdd(Number(selected));
              setSelected(null);
            }
          }}
          loading={adding}
          disabled={!selected}
        >
          Adicionar
        </Button>
      </Group>
    </Paper>
  );
};

export default MembrosSection;
