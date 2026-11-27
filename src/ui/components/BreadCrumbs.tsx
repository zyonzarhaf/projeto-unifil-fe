import { Anchor, Breadcrumbs } from "@mantine/core";
import { NavLink } from "react-router";

type Link = { url: string; label: string };

// Com um nível só não há caminho a mostrar
export const BreadCrumbs = ({ links }: { links: Link[] }) => {
  if (links.length <= 1) return null;

  return (
    <Breadcrumbs
      separator=">"
      mb="lg"
      styles={{
        breadcrumb: { fontSize: "var(--mantine-font-size-md)" },
        separator: { color: "var(--mantine-color-dimmed)" },
      }}
    >
      {links.map((link) => (
        <Anchor
          key={link.url}
          component={NavLink}
          to={link.url}
          underline="never"
          c="dimmed"
          fw={400}
        >
          {link.label}
        </Anchor>
      ))}
    </Breadcrumbs>
  );
};
