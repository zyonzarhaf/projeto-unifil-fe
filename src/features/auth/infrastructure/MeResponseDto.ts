export type MeResponseDto = {
  organizacao_id: number | null;
  organizacao_nome: string | null;
  projeto_id: number | null;
  projeto_titulo: string | null;
  usuario_email: string;
  usuario_id: number;
  usuario_nome: string;
  usuario_sobrenome: string;
  usuario_usuario: string | null;
  usuario_papel: string | null;
  usuario_permissoes: string[];
};
