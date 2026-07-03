import { Paper, Stack } from "@mantine/core";
import type { ReactNode } from "react";

import CtxItem from "./CtxItem";

type CtxPickerProps<T extends { id: number }> = {
  items: T[];
  currentId: number | undefined;
  onSelect: (id: number) => void;
  renderItem: (item: T) => ReactNode;
};

const CtxPicker = <T extends { id: number }>({
  items,
  currentId,
  onSelect,
  renderItem,
}: CtxPickerProps<T>) => (
  <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
    <Stack gap={0}>
      {items.map((item) => (
        <CtxItem
          key={item.id}
          selected={currentId === item.id}
          onClick={() => onSelect(item.id)}
        >
          {renderItem(item)}
        </CtxItem>
      ))}
    </Stack>
  </Paper>
);

export default CtxPicker;
