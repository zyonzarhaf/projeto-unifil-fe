import type {
  PapelCampoOrdenavel,
  PapelFiltros,
  PapelRepository,
} from "@/core/application-services/types";
import type { Papel } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type { PapelCreationDataModel, PapelResponseDataModel } from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<keyof PapelFiltros, string>,
  ordenacao: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<PapelCampoOrdenavel, string>,
};

const toPapel = (dataModel: PapelResponseDataModel): Papel => ({
  id: dataModel.id,
  descricao: dataModel.descricao,
});

const toPapelCreationDataModel = (
  entidade: Omit<Papel, "id">
): PapelCreationDataModel => ({
  descricao: entidade.descricao,
});

export const papel = (): PapelRepository => ({
  findPapeis: async (consulta = {}, options) => {
    const { data } = await apiClient.get(apiRoutes.PAPEIS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
      ...(options?.signal && { signal: options.signal }),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toPapel);
  },
  getPapelById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.PAPEIS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toPapel);
  },
  createPapel: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.PAPEIS,
      toPapelCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toPapel);
  },
  updatePapelById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.PAPEIS}/${id}`,
      toPapelCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toPapel);
  },
  deletePapelById: async (id) => {
    await apiClient.delete(`${apiRoutes.PAPEIS}/${id}`);
  },
});
