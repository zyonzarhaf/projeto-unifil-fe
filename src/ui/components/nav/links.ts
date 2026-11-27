import {
  IconBuilding,
  IconCalendarEvent,
  IconCheckbox,
  IconClipboardList,
  IconDashboard,
  IconFolderOpen,
  IconFolders,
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
    requiredPermissions: ["tarefas.acessar"],
    requiresProjeto: true,
  },
  {
    id: 2,
    url: "/tarefas",
    icon: IconCheckbox,
    label: "Tarefas",
    requiredPermissions: ["tarefas.acessar"],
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
        requiredPermissions: ["metodologias.acessar"],
      },
      {
        id: 5,
        url: "/etapas",
        icon: IconCalendarEvent,
        label: "Etapas",
        requiredPermissions: ["etapas.acessar"],
      },
      {
        // Administração dos projetos da organização; independe do projeto da
        // sessão, escolhido no link 10
        id: 14,
        url: "/projetos",
        icon: IconFolders,
        label: "Projetos",
        requiredPermissions: ["projetos.acessar"],
      },
      {
        id: 6,
        url: "/status",
        icon: IconSettings,
        label: "Status",
        requiredPermissions: ["status.acessar"],
        requiresProjeto: true,
      },
      {
        id: 7,
        url: "/papeis",
        icon: IconUsers,
        label: "Papéis",
        requiredPermissions: ["papeis.acessar"],
        requiresProjeto: true,
      },
      {
        id: 8,
        url: "/usuarios",
        icon: IconUsers,
        label: "Usuários",
        requiredPermissions: ["usuarios.acessar"],
      },
    ],
  },
  {
    id: 9,
    url: "/sessao/organizacao",
    icon: IconFolderOpen,
    label: "Organizações",
    requiredPermissions: [],
  },
  {
    id: 10,
    url: "/sessao/projeto",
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
  {
    id: 12,
    url: "/organizacoes",
    icon: IconBuilding,
    label: "Organizações",
    requiredPermissions: ["organizacoes.acessar"],
  },
  {
    // Super-administrador; o administrador usa o link 8, na organização da sessão
    id: 13,
    url: "/usuarios",
    icon: IconUsers,
    label: "Usuários",
    requiredPermissions: ["usuarios.acessar-entre-organizacoes"],
  },
];

export const links: FlatLinkDef[] = flatten(definitions);

export const groups: NavigationGroup[] = [
  { label: "Operação", linkIds: [1, 2] },
  { label: "Configurações", linkIds: [3] },
  { label: "Administração", linkIds: [12, 13] },
  { label: "Conta", linkIds: [11] },
];
