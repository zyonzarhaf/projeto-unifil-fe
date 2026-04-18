import { Group } from "@mantine/core";

import { DeleteButton, EditButton } from "@/ui/components";

type DefaultActionComponentProps = {
  rowId: string;
  deleting: boolean;
  onDelete: (id: number) => void;
  entityName: string;
};

const DefaultActionComponent = ({
  rowId,
  deleting,
  onDelete,
  entityName,
}: DefaultActionComponentProps) => (
  <Group gap={0} wrap="nowrap" justify="center">
    <EditButton to={`${rowId}/editar`} />
    <DeleteButton
      target={Number(rowId)}
      deleting={deleting}
      onConfirm={onDelete}
      entityName={entityName}
    />
  </Group>
);

export default DefaultActionComponent;
