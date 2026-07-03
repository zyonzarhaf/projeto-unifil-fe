import { Badge, Group, ThemeIcon, UnstyledButton } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import type { ReactNode } from "react";

type CtxItemProps = {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

const CtxItem = ({ selected, onClick, children }: CtxItemProps) => (
  <UnstyledButton
    onClick={onClick}
    {...(selected && { bg: "var(--app-color-selected-bg)" })}
    p="md"
    w="100%"
  >
    <Group justify="space-between" align="center" wrap="nowrap">
      {children}
      {selected && (
        <Group gap="xs" align="center">
          <Badge size="md" radius="xs" variant="outline">
            Selecionado
          </Badge>
          <ThemeIcon size="sm" variant="filled" radius="xl">
            <IconCheck size={12} />
          </ThemeIcon>
        </Group>
      )}
    </Group>
  </UnstyledButton>
);

export default CtxItem;
