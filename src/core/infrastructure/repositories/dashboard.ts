import type { DashboardRepository } from "@/core/application-services/types";
import type { Dashboard } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import type { DashboardResponseDataModel } from "../types";

const toDashboard = (dataModel: DashboardResponseDataModel): Dashboard => ({
  estatisticas: {
    projetos: dataModel.stats.projetos,
    tarefas: dataModel.stats.tarefas,
    tarefasPendentes: dataModel.stats.tarefas_pendentes,
    tarefasEmAndamento: dataModel.stats.tarefas_em_andamento,
    tarefasConcluidas: dataModel.stats.tarefas_concluidas,
    comentarios: dataModel.stats.comentarios,
    membros: dataModel.stats.membros,
    horasGastas: dataModel.stats.horas_gastas ?? 0,
  },
  tarefasRecentes: dataModel.recent_tarefas.map((tarefa) => ({
    id: tarefa.id,
    titulo: tarefa.titulo,
    status: tarefa.status,
    projeto: tarefa.projeto,
    createdAt: tarefa.created_at,
  })),
});

export const dashboard = (): DashboardRepository => ({
  getDashboard: async () => {
    const { data } = await apiClient.get<DashboardResponseDataModel>(
      apiRoutes.DASHBOARD
    );

    return toDashboard(data);
  },
});
