import type { TarefaOutputDto } from "@/core/application-services/types";
import { toHorasEMinutos, toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  tarefas: TarefaOutputDto[];
};

const colunas = [
  { id: "titulo", titulo: "Título", ordenavel: true, filtro: "texto" },
  { id: "etapa", titulo: "Etapa", ordenavel: true, filtro: "texto" },
  { id: "status", titulo: "Status", ordenavel: true, filtro: "texto" },
  { id: "responsavel", titulo: "Responsável", ordenavel: false },
  { id: "prioridade", titulo: "Prioridade", ordenavel: true },
  { id: "horasGastas", titulo: "Horas", ordenavel: true },
  { id: "dataInicio", titulo: "Início", ordenavel: true },
  { id: "dataFim", titulo: "Fim", ordenavel: true },
] as const;

export const TarefaTablePresenter = ({ tarefas }: Props) => ({
  colunas,
  linhas: tarefas.map((tarefa) => ({
    id: tarefa.id,
    titulo: tarefa.titulo,
    etapa: tarefa.etapaDescricao ?? "",
    status: tarefa.statusDescricao ?? "",
    responsavel: tarefa.usuarioNome ?? "—",
    prioridade: tarefa.prioridade ?? "—",
    horasGastas:
      tarefa.horasGastas != null ? toHorasEMinutos(tarefa.horasGastas) : "—",
    dataInicio: toLocalDateString(tarefa.dataInicio ?? "") ?? "—",
    dataFim: toLocalDateString(tarefa.dataFim ?? "") ?? "—",
  })),
});

export type TarefaTableViewModel = ReturnType<typeof TarefaTablePresenter>;
