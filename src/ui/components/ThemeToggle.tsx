import {
  ActionIcon,
  Menu,
  Tooltip,
  useMantineColorScheme,
} from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

const ThemeToggle = ({
  variant = "button",
}: {
  variant?: "button" | "menu-item";
}) => {
  const { colorScheme, setColorScheme } =
    useMantineColorScheme();

  const icon = colorScheme === "dark"
    ? <IconSun size={variant === "button" ? 16 : 14} />
    : <IconMoon size={variant === "button" ? 16 : 14} />;

  const toggle = () =>
    setColorScheme(
      colorScheme === "light" ? "dark" : "light"
    );

  if (variant === "menu-item") {
    return (
      <Menu.Item leftSection={icon} onClick={toggle}>
        {colorScheme === "dark"
          ? "Tema claro"
          : "Tema escuro"}
      </Menu.Item>
    );
  }

  return (
    <Tooltip label="Trocar para tema claro/escuro">
      <ActionIcon
        size="lg"
        variant="default"
        radius="md"
        aria-label="Toggle color scheme"
        onClick={toggle}
      >
        {icon}
      </ActionIcon>
    </Tooltip>
  );
};

export default ThemeToggle;
