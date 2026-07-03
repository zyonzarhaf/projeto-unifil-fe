import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { ProjetoCtxRepository } from "../application-services";
import type { ProjetoCtx } from "../domain-model";

const AxiosProjetoCtxRepository = (
  apiResponseTransformer: ApiResponseTransformer<ProjetoCtx>
): ProjetoCtxRepository => ({
  findProjetosCtx: async (params = {}) => {
    const { data } = await apiClient.get(API_ROUTES.PROJETO_CONTEXT, { params });
    return apiResponseTransformer.transformApiResponse(data);
  },

  switchProjetoCtx: async (projetoId) => {
    await apiClient.post(API_ROUTES.PROJETO_CONTEXT, { projeto_id: projetoId });
  },
});

export default AxiosProjetoCtxRepository;
