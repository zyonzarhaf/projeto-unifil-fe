import { Box, Collapse, Group, Text, UnstyledButton } from "@mantine/core";
import { IconChevronRight } from "@tabler/icons-react";
import { type ElementType, type ReactNode, useState } from "react";

type NavItem = { url: string; icon: ElementType; label: string; links?: NavItem[] };

type Props = {
  icon: ElementType;
  initiallyExpanded: boolean;
  label: string;
  links: NavItem[];
  render: (links: NavItem[]) => ReactNode;
};

const CollapsibleLinks = ({ icon: Icon, initiallyExpanded, label, links, render }: Props) => {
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
            transition: "200ms ease",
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
