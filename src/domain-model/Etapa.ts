import type { Metodologia } from "./Metodologia";
import type { Tarefa } from "./Tarefa";

export type Etapa = {
  id: number;
  descricao: string;
  metodologiaId: number;
  duracao: number | null;
  dataInicio: string | null;
  dataFim: string | null;
  ordem: number | null;
  metodologia?: Metodologia;
  tarefas?: Tarefa[];
};
