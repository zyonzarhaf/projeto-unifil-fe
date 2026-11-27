import { Box, Divider, NavLink, Text, Tooltip } from "@mantine/core";
import { NavLink as RouterNavLink } from "react-router";

import { resolveLinks } from "./helpers";
import type { FlatLinkDef, NavigationGroup } from "./types";

type CollapsibleLinkProps = {
  link: FlatLinkDef;
  links: FlatLinkDef[];
  aoNavegar: () => void;
};

type NavLinksProps = {
  links: FlatLinkDef[];
  groups: NavigationGroup[];
  // Painel recolhido: só os ícones, com o nome no tooltip
  recolhido?: boolean;
  aoNavegar?: () => void;
};

const GroupLabel = ({ children }: { children: string }) => (
  <Text size="xs" my="sm" pl="sm" fw="bold" tt="uppercase" c="dimmed">
    {children}
  </Text>
);

const LinkDoPainel = ({
  link,
  recolhido,
  aoNavegar,
}: {
  link: FlatLinkDef;
  recolhido: boolean;
  aoNavegar: () => void;
}) => {
  const item = (
    <NavLink
      component={RouterNavLink}
      to={link.url!}
      onClick={aoNavegar}
      aria-label={link.label}
      leftSection={<link.icon size={18} />}
      {...(!recolhido && { label: link.label })}
    />
  );

  return recolhido ? (
    <Tooltip label={link.label} position="right" withArrow>
      {item}
    </Tooltip>
  ) : (
    item
  );
};

const CollapsibleLink = ({ link, links, aoNavegar }: CollapsibleLinkProps) => (
  <NavLink
    label={link.label}
    leftSection={<link.icon size={18} />}
    childrenOffset={28}
  >
    {resolveLinks(link.links!, links).map((child) => {
      if (!child.url) return null;

      return (
        <NavLink
          key={child.id}
          component={RouterNavLink}
          label={child.label}
          to={child.url}
          onClick={aoNavegar}
        />
      );
    })}
  </NavLink>
);

export const NavLinks = ({
  links,
  groups,
  recolhido = false,
  aoNavegar = () => {},
}: NavLinksProps) => {
  const visibleGroups = groups
    .map((group) => ({
      label: group.label,
      links: resolveLinks(group.linkIds, links),
    }))
    .filter((g) => g.links.length > 0);

  return (
    <>
      {visibleGroups.map((group, i) => (
        <Box key={group.label} mb={recolhido ? "xs" : "xl"}>
          {recolhido ? (
            // Sem nome de grupo na faixa: uma linha separa os grupos
            i > 0 && <Divider mb="xs" />
          ) : (
            <GroupLabel>{group.label}</GroupLabel>
          )}
          {group.links.map((link) =>
            link.links ? (
              recolhido ? (
                // Na faixa os filhos aparecem como ícones soltos
                resolveLinks(link.links, links)
                  .filter((child) => child.url)
                  .map((child) => (
                    <LinkDoPainel
                      key={child.id}
                      link={child}
                      recolhido
                      aoNavegar={aoNavegar}
                    />
                  ))
              ) : (
                <CollapsibleLink
                  key={link.id}
                  link={link}
                  links={links}
                  aoNavegar={aoNavegar}
                />
              )
            ) : (
              <LinkDoPainel
                key={link.id}
                link={link}
                recolhido={recolhido}
                aoNavegar={aoNavegar}
              />
            )
          )}
        </Box>
      ))}
    </>
  );
};
