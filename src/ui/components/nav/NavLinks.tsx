import { Box, NavLink, Text } from "@mantine/core";
import { NavLink as RouterNavLink } from "react-router";

import { resolveLinks } from "./helpers";
import type { FlatLinkDef, NavigationGroup } from "./types";

type CollapsibleLinkProps = {
  link: FlatLinkDef;
  links: FlatLinkDef[];
};

type NavLinksProps = {
  links: FlatLinkDef[];
  groups: NavigationGroup[];
};

const navStyles = {
  root: { borderRadius: "var(--mantine-radius-sm)" },
};

const GroupLabel = ({ children }: { children: string }) => (
  <Text size="sm" my="sm" pl="sm" fw="bold" tt="uppercase">
    {children}
  </Text>
);

const CollapsibleLink = ({ link, links }: CollapsibleLinkProps) => (
  <NavLink
    label={link.label}
    leftSection={<link.icon size={18} />}
    childrenOffset={28}
    styles={navStyles}
  >
    {resolveLinks(link.links!, links).map((child) => {
      if (!child.url) return null;
      return (
        <NavLink
          key={child.id}
          component={RouterNavLink}
          label={child.label}
          styles={navStyles}
          to={child.url}
        />
      );
    })}
  </NavLink>
);

const NavLinks = ({ links, groups }: NavLinksProps) => {
  const visibleGroups = groups
    .map((group) => ({
      label: group.label,
      links: resolveLinks(group.linkIds, links),
    }))
    .filter((g) => g.links.length > 0);

  return (
    <>
      {visibleGroups.map((group) => (
        <Box key={group.label} mb="xl">
          <GroupLabel>{group.label}</GroupLabel>
          {group.links.map((link) =>
            link.links ? (
              <CollapsibleLink key={link.id} link={link} links={links} />
            ) : (
              <NavLink
                key={link.id}
                component={RouterNavLink}
                label={link.label}
                leftSection={<link.icon size={18} />}
                styles={navStyles}
                to={link.url!}
              />
            )
          )}
        </Box>
      ))}
    </>
  );
};

export default NavLinks;
