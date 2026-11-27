import type {
  EtapaCampoOrdenavel,
  EtapaFiltros,
  EtapaRepository,
} from "@/core/application-services/types";
import type { Etapa } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type { EtapaCreationDataModel, EtapaResponseDataModel } from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    descricao: "descricao",
    metodologiaId: "metodologia_id",
    ordem: "ordem",
    duracao: "duracao",
    metodologia: "metodologia.descricao",
  } satisfies Record<keyof EtapaFiltros, string>,
  ordenacao: {
    id: "id",
    descricao: "descricao",
    ordem: "ordem",
    duracao: "duracao",
    metodologiaId: "metodologia_id",
    metodologia: "metodologia_descricao",
  } satisfies Record<EtapaCampoOrdenavel, string>,
};

const toEtapa = (dataModel: EtapaResponseDataModel): Etapa => ({
  id: dataModel.id,
  descricao: dataModel.descricao,
  metodologiaId: dataModel.metodologia_id,
  metodologiaDescricao: dataModel.metodologia_descricao,
  ordem: dataModel.ordem,
  duracao: dataModel.duracao,
});

const toEtapaCreationDataModel = (
  entidade: Omit<Etapa, "id">
): EtapaCreationDataModel => ({
  descricao: entidade.descricao,
  metodologia_id: entidade.metodologiaId,
  duracao: entidade.duracao,
  ordem: entidade.ordem,
});

export const etapa = (): EtapaRepository => ({
  findEtapas: async (consulta = {}, options) => {
    const { data } = await apiClient.get(apiRoutes.ETAPAS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
      ...(options?.signal && { signal: options.signal }),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toEtapa);
  },
  getEtapaById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.ETAPAS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toEtapa);
  },
  createEtapa: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.ETAPAS,
      toEtapaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toEtapa);
  },
  updateEtapaById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.ETAPAS}/${id}`,
      toEtapaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toEtapa);
  },
  deleteEtapaById: async (id) => {
    await apiClient.delete(`${apiRoutes.ETAPAS}/${id}`);
  },
});
