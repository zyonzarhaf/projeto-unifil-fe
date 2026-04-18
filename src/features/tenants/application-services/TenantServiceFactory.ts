import type { TenantRepository } from "./TenantRepository";

type Dependencies = { tenantRepository: TenantRepository };

export type TenantService = {
  findTenants: TenantRepository["findTenants"];
  switchTenant: TenantRepository["switchTenant"];
};

const TenantServiceFactory = ({
  tenantRepository,
}: Dependencies): TenantService => ({ ...tenantRepository });

export default TenantServiceFactory;
