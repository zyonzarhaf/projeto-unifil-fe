export type ComentarioResponseDto = {
  id: number;
  tarefa_id: number;
  usuario_id: number;
  parent_id: number | null;
  conteudo: string;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  tarefa_titulo: string | null;
  usuario_nome: string | null;
  usuario_email: string | null;
};
