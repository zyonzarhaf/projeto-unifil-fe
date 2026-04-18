import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { TenantRepository } from "../application-services";
import type { Tenant } from "../domain-model";

const AxiosTenantRepository = (
  apiResponseTransformer: ApiResponseTransformer<Tenant>
): TenantRepository => ({
  findTenants: async () => {
    const { data } = await apiClient.get(API_ROUTES.TENANT_CONTEXT);
    return apiResponseTransformer.transformApiResponse(data);
  },

  switchTenant: async (tenantId) => {
    await apiClient.post(API_ROUTES.TENANT_CONTEXT, { tenant_id: tenantId });
  },
});

export default AxiosTenantRepository;
