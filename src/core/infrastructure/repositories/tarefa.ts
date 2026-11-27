import type {
  TarefaCampoOrdenavel,
  TarefaFiltros,
  TarefaRepository,
} from "@/core/application-services/types";
import type { Tarefa } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  TarefaCreationDataModel,
  TarefaResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    titulo: "titulo",
    statusId: "status_id",
    usuarioId: "usuario_id",
    etapaId: "etapa_id",
    dataInicio: "data_inicio",
    dataFim: "data_fim",
    etapa: "etapa",
    status: "status",
  } satisfies Record<keyof TarefaFiltros, string>,
  ordenacao: {
    id: "id",
    titulo: "titulo",
    dataInicio: "data_inicio",
    dataFim: "data_fim",
    prioridade: "prioridade",
    horasGastas: "horas_gastas",
    etapa: "etapa",
    status: "status",
  } satisfies Record<TarefaCampoOrdenavel, string>,
};

const toTarefa = (dataModel: TarefaResponseDataModel): Tarefa => ({
  id: dataModel.id,
  projetoId: dataModel.projeto_id,
  statusId: dataModel.status_id,
  usuarioId: dataModel.usuario_id,
  etapaId: dataModel.etapa_id,
  titulo: dataModel.titulo,
  descricao: dataModel.descricao,
  dataInicio: dataModel.data_inicio,
  dataFim: dataModel.data_fim,
  prioridade: dataModel.prioridade,
  horasGastas: dataModel.horas_gastas ?? null,
  projetoTitulo: dataModel.projeto_titulo,
  statusDescricao: dataModel.status_descricao,
  etapaDescricao: dataModel.etapa_descricao,
  usuarioNome: dataModel.usuario_nome,
});

const toTarefaCreationDataModel = (
  entidade: Omit<
    Tarefa,
    | "id"
    | "projetoId"
    | "projetoTitulo"
    | "statusDescricao"
    | "etapaDescricao"
    | "usuarioNome"
  >
): TarefaCreationDataModel => ({
  status_id: entidade.statusId,
  usuario_id: entidade.usuarioId,
  etapa_id: entidade.etapaId,
  titulo: entidade.titulo,
  descricao: entidade.descricao,
  data_inicio: entidade.dataInicio,
  data_fim: entidade.dataFim,
  prioridade: entidade.prioridade,
  horas_gastas: entidade.horasGastas,
});

export const tarefa = (): TarefaRepository => ({
  findTarefas: async (consulta = {}) => {
    const { data } = await apiClient.get(apiRoutes.TAREFAS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toTarefa);
  },
  getTarefaById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.TAREFAS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toTarefa);
  },
  createTarefa: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.TAREFAS,
      toTarefaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toTarefa);
  },
  updateTarefaById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.TAREFAS}/${id}`,
      toTarefaCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toTarefa);
  },
  deleteTarefaById: async (id) => {
    await apiClient.delete(`${apiRoutes.TAREFAS}/${id}`);
  },
});
