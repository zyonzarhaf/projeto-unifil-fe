import { ActionIcon } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import { Link } from "react-router";

const EditButton = ({ to }: { to: string }) => {
  return (
    <ActionIcon
      size="md"
      variant="subtle"
      component={Link}
      to={to}
    >
      <IconEdit size={16} />
    </ActionIcon>
  );
};

export default EditButton;
