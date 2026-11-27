import type { DashboardOutputDto } from "@/core/application-services/types";
import { toHorasEMinutos } from "@/ui/utils/formatters";

type Props = {
  dashboard: DashboardOutputDto | undefined;
};

export const PaginaInicialPresenter = ({ dashboard }: Props) => {
  const estatisticas = dashboard?.estatisticas;

  return {
    indicadores: [
      { id: "tarefas", titulo: "Tarefas", valor: estatisticas?.tarefas ?? 0 },
      {
        id: "tarefasPendentes",
        titulo: "Pendentes",
        valor: estatisticas?.tarefasPendentes ?? 0,
      },
      {
        id: "tarefasEmAndamento",
        titulo: "Em Andamento",
        valor: estatisticas?.tarefasEmAndamento ?? 0,
      },
      {
        id: "tarefasConcluidas",
        titulo: "Concluídas",
        valor: estatisticas?.tarefasConcluidas ?? 0,
      },
      {
        id: "horasGastas",
        titulo: "Horas Gastas",
        valor: toHorasEMinutos(estatisticas?.horasGastas ?? 0),
      },
      { id: "membros", titulo: "Membros", valor: estatisticas?.membros ?? 0 },
      {
        id: "comentarios",
        titulo: "Comentários",
        valor: estatisticas?.comentarios ?? 0,
      },
    ] as const,
  };
};

export type PaginaInicialViewModel = ReturnType<typeof PaginaInicialPresenter>;
