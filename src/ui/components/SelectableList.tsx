import {
  Box,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import type { ComponentType } from "react";

import { SelectableListItem } from "./SelectableListItem";

type SelectableListItemData = {
  id: number;
  title: string;
  description?: string | undefined;
};

type SelectableListProps = {
  items: SelectableListItemData[];
  currentId: number | undefined;
  onSelect: (id: number) => void;
  icon: ComponentType<{ size: number }>;
};

export const SelectableList = ({
  items,
  currentId,
  onSelect,
  icon: Icon,
}: SelectableListProps) => (
  <Paper withBorder style={{ overflow: "hidden" }}>
    <Stack gap={0}>
      {items.map((item) => (
        <SelectableListItem
          key={item.id}
          selected={currentId === item.id}
          onClick={() => onSelect(item.id)}
        >
          <Group align="center" gap="sm">
            <ThemeIcon size="lg" variant="light">
              <Icon size={24} />
            </ThemeIcon>
            <Box>
              <Title order={5}>{item.title}</Title>
              {item.description && (
                <Text size="sm" c="dimmed">
                  {item.description}
                </Text>
              )}
            </Box>
          </Group>
        </SelectableListItem>
      ))}
    </Stack>
  </Paper>
);
