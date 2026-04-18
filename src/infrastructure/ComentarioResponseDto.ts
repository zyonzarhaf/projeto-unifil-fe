export type ComentarioResponseDto = {
  id: number;
  tarefa_id: number;
  user_id: number;
  parent_id: number | null;
  conteudo: string;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  user?: { id: number; nome: string | null; sobrenome: string | null; usuario: string | null; email: string | null };
  replies?: ComentarioResponseDto[];
};
