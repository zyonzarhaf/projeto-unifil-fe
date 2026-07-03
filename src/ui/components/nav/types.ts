import type { ComponentType } from "react";

export type Icon = ComponentType<{ size: number; color?: string }>;

export type LinkDef = {
  id: number;
  url?: string;
  icon: Icon;
  label: string;
  children?: LinkDef[];
  requiredPermissions: string[];
  requiresOrganizacao?: boolean;
  requiresProjeto?: boolean;
};

export type FlatLinkDef = Omit<LinkDef, "children"> & {
  links?: number[];
};

export type NavigationGroup = {
  label: string;
  linkIds: number[];
};
