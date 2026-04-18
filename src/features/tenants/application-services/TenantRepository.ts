import type { CanonicalResponse } from "@/types";

import type { Tenant } from "../domain-model";

export type TenantRepository = {
  findTenants: () => Promise<CanonicalResponse<Tenant>>;
  switchTenant: (tenantId: number) => Promise<void>;
};
