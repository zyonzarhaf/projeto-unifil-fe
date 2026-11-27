import type {
  ProjetoCampoOrdenavel,
  ProjetoFiltros,
  ProjetoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  ProjetoCreationDataModel,
  ProjetoResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    titulo: "titulo",
    metodologia: "metodologia",
    status: "status",
    dataInicio: "data_inicio",
    dataFim: "data_fim",
    dataVencimento: "data_vencimento",
  } satisfies Record<keyof ProjetoFiltros, string>,
  ordenacao: {
    id: "id",
    titulo: "titulo",
    dataInicio: "data_inicio",
    dataFim: "data_fim",
    metodologia: "metodologia",
    status: "status",
  } satisfies Record<ProjetoCampoOrdenavel, string>,
};

const toProjeto = (dataModel: ProjetoResponseDataModel): Projeto => ({
  id: dataModel.id,
  metodologiaId: dataModel.metodologia_id,
  statusId: dataModel.status_id,
  titulo: dataModel.titulo,
  descricao: dataModel.descricao,
  dataInicio: dataModel.data_inicio,
  dataFim: dataModel.data_fim,
  dataVencimento: dataModel.data_vencimento,
  tarefasCount: dataModel.tarefas_count,
  metodologiaDescricao: dataModel.metodologia_descricao,
  statusDescricao: dataModel.status_descricao,
});

const toProjetoCreationDataModel = (
  entidade: Omit<
    Projeto,
    "id" | "tarefasCount" | "metodologiaDescricao" | "statusDescricao"
  >
): ProjetoCreationDataModel => ({
  metodologia_id: entidade.metodologiaId,
  status_id: entidade.statusId,
  titulo: entidade.titulo,
  descricao: entidade.descricao,
  data_inicio: entidade.dataInicio,
  data_fim: entidade.dataFim,
  data_vencimento: entidade.dataVencimento,
});

export const projeto = (): ProjetoRepository => ({
  findProjetos: async (consulta = {}) => {
    const { data } = await apiClient.get(apiRoutes.PROJETOS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toProjeto);
  },
  getProjetoById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.PROJETOS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toProjeto);
  },
  createProjeto: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.PROJETOS,
      toProjetoCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toProjeto);
  },
  updateProjetoById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.PROJETOS}/${id}`,
      toProjetoCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toProjeto);
  },
  deleteProjetoById: async (id) => {
    await apiClient.delete(`${apiRoutes.PROJETOS}/${id}`);
  },
});
