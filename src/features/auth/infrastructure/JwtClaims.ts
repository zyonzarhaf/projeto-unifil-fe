export type JwtClaims = {
  sub: string;
  usuario_nome: string;
  usuario_sobrenome: string;
  usuario_usuario: string;
  usuario_email: string;
  usuario_papel: string | null;
  organizacao_id: number | null;
  organizacao_nome: string | null;
  projeto_id: number | null;
  projeto_titulo: string | null;
  permissions: string | string[];
  csrf_token: string;
  iat: number;
  exp: number;
};
