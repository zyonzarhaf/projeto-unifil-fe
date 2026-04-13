import { Box, Collapse, Group, Text, UnstyledButton } from "@mantine/core";
import { IconChevronRight } from "@tabler/icons-react";
import { useState } from "react";

const CollapsibleLinks = ({
  icon: Icon,
  initiallyExpanded,
  label,
  links,
  render 
}) => {
  const [collapsed, setCollapsed] = useState(initiallyExpanded || false);

  return (
    <Box pl="sm">
      <UnstyledButton onClick={() => setCollapsed(!collapsed)} w="100%">
        <Group w="100%" justify="space-between" align="center" mb="xs">
          <Group justify="start" align="center" gap="xs">
            <Icon size={18} />
            <Text mb="3px" size="sm">{label}</Text>
          </Group>

          <IconChevronRight size={18} style={{
            transform: collapsed ? "rotate(-90deg)" : "none",
            transition: "200ms ease"
          }} />
        </Group>
      </UnstyledButton>

      <Collapse in={collapsed}>
        <Box pl="md">{render(links)}</Box>
      </Collapse>
    </Box>
  );
};

export default CollapsibleLinks;
