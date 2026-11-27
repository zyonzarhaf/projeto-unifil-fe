import type {
  MetodologiaCampoOrdenavel,
  MetodologiaFiltros,
  MetodologiaRepository,
} from "@/core/application-services/types";
import type { Metodologia } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  MetodologiaCreationDataModel,
  MetodologiaResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<keyof MetodologiaFiltros, string>,
  ordenacao: {
    id: "id",
    descricao: "descricao",
  } satisfies Record<MetodologiaCampoOrdenavel, string>,
};

const toMetodologia = (
  dataModel: MetodologiaResponseDataModel
): Metodologia => ({
  id: dataModel.id,
  descricao: dataModel.descricao,
  etapasCount: dataModel.etapas_count,
  etapasDescricoes: dataModel.etapas_descricoes ?? [],
});

const toMetodologiaCreationDataModel = (
  entidade: Omit<Metodologia, "id" | "etapasCount" | "etapasDescricoes">
): MetodologiaCreationDataModel => ({
  descricao: entidade.descricao,
});

export const metodologia = (): MetodologiaRepository => ({
  findMetodologias: async (consulta = {}) => {
    const { data } = await apiClient.get(apiRoutes.METODOLOGIAS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toMetodologia);
  },
  getMetodologiaById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.METODOLOGIAS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toMetodologia);
  },
  createMetodologia: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.METODOLOGIAS,
      toMetodologiaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toMetodologia);
  },
  updateMetodologiaById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.METODOLOGIAS}/${id}`,
      toMetodologiaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toMetodologia);
  },
  deleteMetodologiaById: async (id) => {
    await apiClient.delete(`${apiRoutes.METODOLOGIAS}/${id}`);
  },
});
