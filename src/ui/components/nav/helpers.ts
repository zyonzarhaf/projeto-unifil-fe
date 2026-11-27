import type { FlatLinkDef, LinkDef } from "./types";

export const flatten = (links: LinkDef[]): FlatLinkDef[] =>
  links.flatMap((link) => {
    const { children, ...rest } = link;

    if (!children) return [rest];

    const parent: FlatLinkDef = { ...rest, links: children.map((c) => c.id) };

    return [parent, ...flatten(children)];
  });

export const resolveLinks = (
  ids: number[],
  links: FlatLinkDef[]
): FlatLinkDef[] => {
  const linkById = new Map(links.map((l) => [l.id, l]));

  return ids.reduce<FlatLinkDef[]>((acc, id) => {
    const link = linkById.get(id);
    if (link) acc.push(link);

    return acc;
  }, []);
};

export const filterLinks = (
  links: FlatLinkDef[],
  isVisible: (link: FlatLinkDef) => boolean
): FlatLinkDef[] => {
  const visibleIds = new Set(links.filter(isVisible).map((link) => link.id));

  return links
    .filter((link) => visibleIds.has(link.id))
    .map((link) =>
      link.links
        ? { ...link, links: link.links.filter((id) => visibleIds.has(id)) }
        : link
    )
    .filter((link) => !link.links || link.links.length > 0);
};
