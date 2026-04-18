import { Button, Group, Menu, ScrollArea, Switch, Tooltip } from "@mantine/core";
import { IconColumns } from "@tabler/icons-react";

type Column = {
  id: string;
  label: string;
  visible: boolean;
};

type ColumnVisibilityMenuProps = {
  columns: Column[];
  onToggle: (id: string) => void;
  onHideAll: () => void;
  onShowAll: () => void;
};

const ColumnVisibilityControl = ({
  columns,
  onToggle,
  onHideAll,
  onShowAll,
}: ColumnVisibilityMenuProps) => (
  <Menu shadow="md" width="auto" closeOnClickOutside closeOnItemClick={false}>
    <Menu.Target>
      <Tooltip label="Mostrar/esconder colunas">
        <Button variant="subtle">
          <IconColumns size={24} />
        </Button>
      </Tooltip>
    </Menu.Target>
    <Menu.Dropdown>
      <ScrollArea.Autosize mah={500} mx="auto">
        <Group p="xs" justify="space-between" gap="xs" wrap="nowrap">
          <Button variant="subtle" onClick={onHideAll}>
            Esconder Todas
          </Button>
          <Button variant="subtle" onClick={onShowAll}>
            Mostrar Todas
          </Button>
        </Group>
        <Menu.Divider />
        {columns.map(column => (
          <Menu.Item key={column.id}>
            <Switch
              label={column.label}
              checked={column.visible}
              onChange={() => onToggle(column.id)}
            />
          </Menu.Item>
        ))}
      </ScrollArea.Autosize>
    </Menu.Dropdown>
  </Menu>
);

export default ColumnVisibilityControl;
