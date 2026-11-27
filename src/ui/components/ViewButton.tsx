import { ActionIcon } from "@mantine/core";
import { IconEye } from "@tabler/icons-react";
import { Link } from "react-router";

type Props = {
  to: string;
  // Ícone que indica o que a página mostra; o padrão é o olho
  icon?: typeof IconEye;
  label?: string;
};

export const ViewButton = ({
  to,
  icon: Icon = IconEye,
  label = "Visualizar",
}: Props) => {
  return (
    <ActionIcon
      size="md"
      variant="subtle"
      component={Link}
      to={to}
      aria-label={label}
      title={label}
    >
      <Icon size={16} />
    </ActionIcon>
  );
};
