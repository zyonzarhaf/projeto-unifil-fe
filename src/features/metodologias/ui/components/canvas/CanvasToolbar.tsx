import { Paper, Stack, Text, UnstyledButton } from "@mantine/core";
import {
  IconCircle,
  IconDiamond,
  IconLetterT,
  IconSquare,
} from "@tabler/icons-react";
import type { DragEvent } from "react";
import { memo } from "react";

const items = [
  { type: "rectangle", label: "Retângulo", icon: IconSquare },
  { type: "circle", label: "Círculo", icon: IconCircle },
  { type: "diamond", label: "Losango", icon: IconDiamond },
  { type: "text", label: "Texto", icon: IconLetterT },
] as const;

const onDragStart = (event: DragEvent, type: string) => {
  event.dataTransfer.setData("application/reactflow-type", type);
  event.dataTransfer.effectAllowed = "move";
};

const CanvasToolbar = () => (
  <Paper shadow="sm" p="sm" radius="md" withBorder w={140}>
    <Text size="xs" fw={700} c="dimmed" mb="xs">
      Formas
    </Text>
    <Stack gap="xs">
      {items.map((item) => (
        <UnstyledButton
          key={item.type}
          draggable
          onDragStart={(e) => onDragStart(e, item.type)}
          style={{ cursor: "grab" }}
        >
          <Paper p="xs" radius="sm" withBorder>
            <Stack gap={2} align="center">
              <item.icon size={20} />
              <Text size="xs">{item.label}</Text>
            </Stack>
          </Paper>
        </UnstyledButton>
      ))}
    </Stack>
  </Paper>
);

export default memo(CanvasToolbar);
