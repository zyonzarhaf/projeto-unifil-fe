import { Breadcrumbs, Text } from "@mantine/core";
import { NavLink } from "react-router";

const BreadCrumbs = ({ links }) => {
  return (
    <Breadcrumbs
      separator=">"
      mb="lg"
      styles={{
        breadcrumb: {
          fontSize: "var(--mantine-font-size-sm)",
          textDecoration: "underline",
          color: "var(--mantine-color-dimmed)",
        },
      }}
    >
      {links.map(l => (
        <NavLink to={l.url} key={l.url}>
          <Text c="dimmed">{l.label}</Text>
        </NavLink>
      ))}
    </Breadcrumbs>
  );
};

export default BreadCrumbs;
