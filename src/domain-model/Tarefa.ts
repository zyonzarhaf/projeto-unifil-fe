import type { Comentario } from "./Comentario";
import type { Etapa } from "./Etapa";
import type { Projeto } from "./Projeto";
import type { Status } from "./Status";
import type { User } from "./User";

export type Tarefa = {
  id: number;
  projetoId: number;
  statusId: number;
  userId: number;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
  etapaId: number | null;
  projeto?: Projeto;
  status?: Status;
  etapa?: Etapa;
  user?: User;
  comentarios?: Comentario[];
};
