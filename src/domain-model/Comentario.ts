export type Comentario = {
  id: number;
  tarefaId: number;
  usuarioId: number;
  parentId: number | null;
  conteudo: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  tarefaTitulo: string | null;
  usuarioNome: string | null;
  usuarioEmail: string | null;
};
