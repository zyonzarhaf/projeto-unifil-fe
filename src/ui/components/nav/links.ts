import {
  IconBuilding,
  IconCalendarEvent,
  IconClipboardList,
  IconFolderOpen,
  IconFolders,
  IconHome,
  IconSettings,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";

import { flatten } from "./helpers";
import type { FlatLinkDef, LinkDef, NavigationGroup } from "./types";

const definitions: LinkDef[] = [
  {
    // Indicadores, tarefas e canvas do projeto da sessão
    id: 1,
    url: "/inicio",
    icon: IconHome,
    label: "Página Inicial",
    requiredPermissions: ["tarefas.acessar"],
    requiresProjeto: true,
  },
  {
    id: 4,
    url: "/metodologias",
    icon: IconClipboardList,
    label: "Metodologias",
    requiredPermissions: ["metodologias.acessar"],
    requiresOrganizacao: true,
  },
  {
    id: 5,
    url: "/etapas",
    icon: IconCalendarEvent,
    label: "Etapas",
    requiredPermissions: ["etapas.acessar"],
    requiresOrganizacao: true,
  },
  {
    // Administração dos projetos da organização; independe do projeto da
    // sessão, escolhido no link 10
    id: 14,
    url: "/projetos",
    icon: IconFolders,
    label: "Projetos",
    requiredPermissions: ["projetos.acessar"],
    requiresOrganizacao: true,
  },
  {
    id: 6,
    url: "/status",
    icon: IconSettings,
    label: "Status",
    requiredPermissions: ["status.acessar"],
    requiresOrganizacao: true,
    requiresProjeto: true,
  },
  {
    id: 7,
    url: "/papeis",
    icon: IconUsers,
    label: "Papéis",
    requiredPermissions: ["papeis.acessar"],
    requiresOrganizacao: true,
    requiresProjeto: true,
  },
  {
    id: 8,
    url: "/usuarios",
    icon: IconUsers,
    label: "Usuários",
    requiredPermissions: ["usuarios.acessar"],
    requiresOrganizacao: true,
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

// Os links 12 e 13 só aparecem para o super-administrador, que não seleciona
// organização
export const groups: NavigationGroup[] = [
  { label: "Início", linkIds: [1] },
  { label: "Conta", linkIds: [11] },
  { label: "Configurações", linkIds: [4, 5, 14, 6, 7, 8, 12, 13] },
];
