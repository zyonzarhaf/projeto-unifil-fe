import { Button, Paper, Stack, Text } from "@mantine/core";
import { IconDeviceFloppy, IconLink, IconLinkOff, IconTrash } from "@tabler/icons-react";
import { memo } from "react";

type NodeContextMenuProps = {
  nodeId: string;
  hasBind: boolean;
  dirty: boolean;
  saving: boolean;
  onClose: () => void;
  onDelete: () => void;
  onBind: () => void;
  onUnbind: () => void;
  onSave: () => void;
};

const NodeContextMenu = ({
  hasBind,
  dirty,
  saving,
  onClose,
  onDelete,
  onBind,
  onUnbind,
  onSave,
}: NodeContextMenuProps) => {
  return (
    <Paper p="sm" w={160}>
      <Text size="xs" fw={700} c="dimmed" mb="xs">
        Ações do Nó
      </Text>
      <Stack gap="xs">
        {hasBind ? (
          <Button
            variant="light"
            size="compact-sm"
            fullWidth
            leftSection={<IconLinkOff size={14} />}
            onClick={onUnbind}
          >
            Desassociar
          </Button>
        ) : (
          <Button
            variant="light"
            size="compact-sm"
            fullWidth
            leftSection={<IconLink size={14} />}
            onClick={onBind}
          >
            Associar
          </Button>
        )}
        <Button
          variant="light"
          color="red"
          size="compact-sm"
          fullWidth
          leftSection={<IconTrash size={14} />}
          onClick={onDelete}
        >
          Excluir nó
        </Button>
        <Button
          variant="light"
          size="compact-sm"
          fullWidth
          leftSection={<IconDeviceFloppy size={14} />}
          disabled={!dirty}
          loading={saving}
          onClick={onSave}
        >
          Salvar
        </Button>
        <Button
          variant="subtle"
          size="compact-xs"
          fullWidth
          onClick={onClose}
        >
          Fechar
        </Button>
      </Stack>
    </Paper>
  );
};

export default memo(NodeContextMenu);
