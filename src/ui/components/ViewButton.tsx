import { ActionIcon } from "@mantine/core";
import { IconEye } from "@tabler/icons-react";
import { Link } from "react-router";

const ViewButton = ({ to }: { to: string }) => {
  return (
    <ActionIcon
      size="md"
      variant="subtle"
      component={Link}
      to={to}
    >
      <IconEye size={16} />
    </ActionIcon>
  );
};

export default ViewButton;
