import { NavLink } from "@mantine/core";
import {
  IconCalendarEvent,
  IconCheckbox,
  IconClipboardList,
  IconDashboard,
  IconFolderOpen,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import { type ElementType, type ReactNode } from "react";
import { NavLink as RouterNavLink } from "react-router";

import CollapsibleLinks from "./CollapsibleLinks";

type NavItem = { url: string; icon: ElementType; label: string; links?: NavItem[] };

const configuracoes: NavItem = {
  url: "",
  label: "Configurações",
  icon: IconSettings,
  links: [
    { url: "/metodologias", icon: IconClipboardList, label: "Metodologias" },
    { url: "/status", icon: IconSettings, label: "Status" },
    { url: "/papeis", icon: IconUsers, label: "Papéis" },
    { url: "/etapas", icon: IconCalendarEvent, label: "Etapas" },
  ],
};

const render = (links: NavItem[]): ReactNode =>
  links.map((link, idx) => {
    if (link.links) {
      return (
        <CollapsibleLinks
          key={idx}
          icon={link.icon}
          label={link.label}
          links={link.links}
          render={render}
          initiallyExpanded={false}
        />
      );
    }
    return (
      <NavLink
        component={RouterNavLink}
        key={idx}
        label={link.label}
        leftSection={link.icon ? <link.icon size={18} /> : null}
        to={link.url}
      />
    );
  });

const NavLinks = () => (
  <>
    <NavLink
      component={RouterNavLink}
      label="Dashboard"
      leftSection={<IconDashboard size={18} />}
      to="/dashboard"
    />
    <NavLink
      component={RouterNavLink}
      label="Projetos"
      leftSection={<IconFolderOpen size={18} />}
      to="/projetos"
    />
    <NavLink
      component={RouterNavLink}
      label="Tarefas"
      leftSection={<IconCheckbox size={18} />}
      to="/tarefas"
    />
    <CollapsibleLinks
      icon={configuracoes.icon}
      label={configuracoes.label}
      links={configuracoes.links!}
      render={render}
      initiallyExpanded={false}
    />
  </>
);

export default NavLinks;
