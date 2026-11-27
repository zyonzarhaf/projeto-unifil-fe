import type {
  DashboardOutputDto,
  DashboardRepository,
} from "@/core/application-services/types";
import type { Dashboard } from "@/core/domain-model/types";

type Dependencias = { dashboardRepository: DashboardRepository };

const toDashboardOutputDto = (dashboard: Dashboard): DashboardOutputDto => ({
  estatisticas: {
    projetos: dashboard.estatisticas.projetos,
    tarefas: dashboard.estatisticas.tarefas,
    tarefasPendentes: dashboard.estatisticas.tarefasPendentes,
    tarefasEmAndamento: dashboard.estatisticas.tarefasEmAndamento,
    tarefasConcluidas: dashboard.estatisticas.tarefasConcluidas,
    comentarios: dashboard.estatisticas.comentarios,
    membros: dashboard.estatisticas.membros,
    horasGastas: dashboard.estatisticas.horasGastas,
  },
  tarefasRecentes: dashboard.tarefasRecentes.map((tarefa) => ({
    id: tarefa.id,
    titulo: tarefa.titulo,
    status: tarefa.status,
    projeto: tarefa.projeto,
    createdAt: tarefa.createdAt,
  })),
});

export const obterDashboard =
  ({ dashboardRepository }: Dependencias) =>
  async () =>
    toDashboardOutputDto(await dashboardRepository.getDashboard());
