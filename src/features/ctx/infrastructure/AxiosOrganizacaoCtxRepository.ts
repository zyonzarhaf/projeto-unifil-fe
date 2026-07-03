import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { OrganizacaoCtxRepository } from "../application-services";
import type { OrganizacaoCtx } from "../domain-model";

const AxiosOrganizacaoCtxRepository = (
  apiResponseTransformer: ApiResponseTransformer<OrganizacaoCtx>
): OrganizacaoCtxRepository => ({
  findOrganizacoesCtx: async (params = {}) => {
    const { data } = await apiClient.get(API_ROUTES.ORGANIZACAO_CONTEXT, { params });
    return apiResponseTransformer.transformApiResponse(data);
  },

  switchOrganizacaoCtx: async (organizacaoId) => {
    await apiClient.post(API_ROUTES.ORGANIZACAO_CONTEXT, { organizacao_id: organizacaoId });
  },
});

export default AxiosOrganizacaoCtxRepository;
