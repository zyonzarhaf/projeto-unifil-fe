import { ActionIcon } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

type Props = { colorScheme: string; onToggle: () => void };

const ThemeToggle = ({ colorScheme, onToggle }: Props) => (
  <ActionIcon variant="subtle" color="white" onClick={onToggle}>
    {colorScheme === "light" ? <IconMoon size={18} /> : <IconSun size={18} />}
  </ActionIcon>
);

export default ThemeToggle;
