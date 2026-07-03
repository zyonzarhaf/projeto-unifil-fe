import type { CanonicalResponse } from "@/types";

import type { TenantUsuario } from "./TenantUsuarioRepository";

export type ProjetoUsuarioRepository = {
  findProjetoUsuarios: (projetoId: string) => Promise<CanonicalResponse<TenantUsuario>>;
  addProjetoUsuario: (projetoId: string, usuarioId: number) => Promise<CanonicalResponse<TenantUsuario>>;
  removeProjetoUsuario: (projetoId: string, usuarioId: number) => Promise<void>;
};
