import { ActionIcon } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

const ThemeToggle = ({ colorScheme, onToggle }) => {
  return (
    <ActionIcon variant="subtle" color="white" onClick={onToggle}>
      {colorScheme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
    </ActionIcon>
  );
};

export default ThemeToggle;
