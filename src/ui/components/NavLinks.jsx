import { NavLink } from "@mantine/core";
import { 
  IconClipboardList,
  IconDashboard,
  IconFolderOpen,
  IconSettings,
  IconUsers,
  IconCheckbox,
  IconMessageCircle,
  IconCalendarEvent,
} from "@tabler/icons-react";
import { NavLink as RouterNavLink } from "react-router";

import CollapsibleLinks from "./CollapsibleLinks";

const projetos = {
  label: "Projetos",
  icon: IconFolderOpen,
  links: [
    { url: "/projetos", icon: IconFolderOpen, label: "Projetos" },
  ],
};

const tarefas = {
  label: "Tarefas",
  icon: IconCheckbox,
  links: [
    { url: "/tarefas", icon: IconCheckbox, label: "Tarefas" },
  ],
};

const configuracoes = {
  label: "Configurações",
  icon: IconSettings,
  links: [
    { url: "/metodologias", icon: IconClipboardList, label: "Metodologias" },
    { url: "/status", icon: IconSettings, label: "Status" },
    { url: "/papeis", icon: IconUsers, label: "Papéis" },
    { url: "/etapas", icon: IconCalendarEvent, label: "Etapas" },
  ],
};

const render = (links) => links.map((link, idx) => {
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

const NavLinks = () => {
  return (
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
      <NavLink
        component={RouterNavLink}
        label="Comentários"
        leftSection={<IconMessageCircle size={18} />}
        to="/comentarios"
      />
      <CollapsibleLinks 
        {...configuracoes} render={render} initiallyExpanded={false} 
      />
    </>
  );
};

export default NavLinks;
