import {
  IconCalendarEvent,
  IconCheckbox,
  IconClipboardList,
  IconDashboard,
  IconFolderOpen,
  IconSettings,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";

import { flatten } from "./helpers";
import type { FlatLinkDef, LinkDef, NavigationGroup } from "./types";

const definitions: LinkDef[] = [
  {
    id: 1,
    url: "/dashboard",
    icon: IconDashboard,
    label: "Dashboard",
    requiredPermissions: ["tarefas.access"],
    requiresProjeto: true,
  },
  {
    id: 2,
    url: "/tarefas",
    icon: IconCheckbox,
    label: "Tarefas",
    requiredPermissions: ["tarefas.access"],
    requiresProjeto: true,
  },
  {
    id: 3,
    icon: IconSettings,
    label: "Configurações",
    requiredPermissions: [],
    requiresOrganizacao: true,
    children: [
      {
        id: 4,
        url: "/metodologias",
        icon: IconClipboardList,
        label: "Metodologias",
        requiredPermissions: ["metodologias.access"],
      },
      {
        id: 5,
        url: "/etapas",
        icon: IconCalendarEvent,
        label: "Etapas",
        requiredPermissions: ["etapas.access"],
      },
      {
        id: 6,
        url: "/status",
        icon: IconSettings,
        label: "Status",
        requiredPermissions: ["status.access"],
        requiresProjeto: true,
      },
      {
        id: 7,
        url: "/papeis",
        icon: IconUsers,
        label: "Papéis",
        requiredPermissions: ["papeis.access"],
        requiresProjeto: true,
      },
      {
        id: 8,
        url: "/usuarios",
        icon: IconUsers,
        label: "Usuários",
        requiredPermissions: ["usuarios.access"],
      },
    ],
  },
  {
    id: 9,
    url: "/organizacoes",
    icon: IconFolderOpen,
    label: "Organizações",
    requiredPermissions: [],
  },
  {
    id: 10,
    url: "/projetos",
    icon: IconFolderOpen,
    label: "Projetos",
    requiredPermissions: [],
    requiresOrganizacao: true,
  },
  {
    id: 11,
    url: "/perfil",
    icon: IconUser,
    label: "Perfil",
    requiredPermissions: [],
  },
];

export const links: FlatLinkDef[] = flatten(definitions);

export const groups: NavigationGroup[] = [
  { label: "Operação", linkIds: [1, 2] },
  { label: "Configurações", linkIds: [3] },
  { label: "Contexto", linkIds: [9, 10] },
  { label: "Conta", linkIds: [11] },
];
