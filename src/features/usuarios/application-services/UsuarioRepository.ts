import type { CanonicalResponse } from "@/types";

import type { Usuario } from "../domain-model";
import type { UsuarioCreationDto } from "../infrastructure";

export type UsuarioRepository = {
  createUsuario: (dto: UsuarioCreationDto) => Promise<CanonicalResponse<Usuario>>;
  deleteUsuarioById: (id: number) => Promise<void>;
  findUsuarios: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Usuario>>;
  getUsuarioById: (id: number) => Promise<CanonicalResponse<Usuario>>;
  updateUsuarioById: (id: number, dto: Partial<UsuarioCreationDto>) => Promise<CanonicalResponse<Usuario>>;
};
