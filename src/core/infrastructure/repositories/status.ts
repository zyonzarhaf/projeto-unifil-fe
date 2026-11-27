import type {
  StatusCampoOrdenavel,
  StatusFiltros,
  StatusRepository,
} from "@/core/application-services/types";
import type { Status } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  StatusCreationDataModel,
  StatusResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<keyof StatusFiltros, string>,
  ordenacao: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<StatusCampoOrdenavel, string>,
};

const toStatus = (dataModel: StatusResponseDataModel): Status => ({
  id: dataModel.id,
  descricao: dataModel.descricao,
});

const toStatusCreationDataModel = (
  entidade: Omit<Status, "id">
): StatusCreationDataModel => ({
  descricao: entidade.descricao,
});

export const status = (): StatusRepository => ({
  findStatus: async (consulta = {}, options) => {
    const { data } = await apiClient.get(apiRoutes.STATUS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
      ...(options?.signal && { signal: options.signal }),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toStatus);
  },
  getStatusById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.STATUS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toStatus);
  },
  createStatus: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.STATUS,
      toStatusCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toStatus);
  },
  updateStatusById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.STATUS}/${id}`,
      toStatusCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toStatus);
  },
  deleteStatusById: async (id) => {
    await apiClient.delete(`${apiRoutes.STATUS}/${id}`);
  },
});
