import type { User } from "./User";

export type Comentario = {
  id: number;
  tarefaId: number;
  userId: number;
  parentId: number | null;
  conteudo: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  user: User | null;
  replies: Comentario[] | null;
};
