import { ActionIcon, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconTrash } from "@tabler/icons-react";

type DeleteButtonProps<T = number> = {
  target: T;
  // Nome que o usuário reconhece; sem ele, o modal mostra o id
  targetName?: string;
  deleting: boolean;
  onConfirm: (target: T) => unknown;
  entityName: string;
};

export const DeleteButton = <T = number,>({
  target,
  targetName,
  deleting,
  onConfirm,
  entityName = "registro",
}: DeleteButtonProps<T>) => {
  const handleDeleteClick = () => {
    modals.openConfirmModal({
      title: `Certeza que deseja remover ${entityName} ${
        targetName ? `"${targetName}"` : `#${target}`
      }?`,
      children: (
        <Text size="sm">
          Essa ação vai remover {entityName} do banco de dados. Clique em um dos
          botões para prosseguir.
        </Text>
      ),
      labels: { confirm: "Confirmar", cancel: "Cancelar" },
      confirmProps: { color: "red" },
      onConfirm: () => onConfirm(target),
    });
  };

  return (
    <ActionIcon
      size="md"
      variant="subtle"
      loading={deleting}
      onClick={handleDeleteClick}
    >
      <IconTrash size={16} />
    </ActionIcon>
  );
};
