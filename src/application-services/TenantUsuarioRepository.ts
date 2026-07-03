import type { TenantUsuarioCreationDto } from "@/infrastructure/TenantUsuarioCreationDto";
import type { CanonicalResponse } from "@/types";

export type TenantUsuario = {
  id: number;
  nome: string | null;
  sobrenome: string | null;
  usuario: string | null;
  email: string | null;
};

export type TenantUsuarioRepository = {
  findTenantUsuarios: (params?: Record<string, unknown>) => Promise<CanonicalResponse<TenantUsuario>>;
  getTenantUsuarioById: (id: number) => Promise<CanonicalResponse<TenantUsuario>>;
  createTenantUsuario: (dto: TenantUsuarioCreationDto) => Promise<CanonicalResponse<TenantUsuario>>;
  updateTenantUsuarioById: (id: number, dto: Partial<TenantUsuarioCreationDto>) => Promise<CanonicalResponse<TenantUsuario>>;
  deleteTenantUsuarioById: (id: number) => Promise<void>;
};
