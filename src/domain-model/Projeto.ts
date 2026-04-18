import type { Metodologia } from "./Metodologia";
import type { Status } from "./Status";
import type { Tarefa } from "./Tarefa";

export type Projeto = {
  id: number;
  metodologiaId: number;
  statusId: number;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
  tarefasCount?: number;
  metodologia?: Metodologia;
  status?: Status;
  tarefas?: Tarefa[];
  usuarios?: { id: number; nome: string | null; sobrenome: string | null; email: string | null }[];
};
