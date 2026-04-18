import type { TenantUsuarioRepository } from "./TenantUsuarioRepository";

type Dependencies = { tenantUsuarioRepository: TenantUsuarioRepository };

export type TenantUsuarioService = {
  findTenantUsuarios: TenantUsuarioRepository["findTenantUsuarios"];
  getTenantUsuarioById: TenantUsuarioRepository["getTenantUsuarioById"];
  createTenantUsuario: TenantUsuarioRepository["createTenantUsuario"];
  updateTenantUsuarioById: TenantUsuarioRepository["updateTenantUsuarioById"];
  deleteTenantUsuarioById: TenantUsuarioRepository["deleteTenantUsuarioById"];
};

const TenantUsuarioServiceFactory = ({ tenantUsuarioRepository }: Dependencies): TenantUsuarioService => ({
  ...tenantUsuarioRepository,
});

export default TenantUsuarioServiceFactory;
