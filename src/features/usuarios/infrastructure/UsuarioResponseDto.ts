type OrganizacaoDto = { id: number; nome: string };

export type UsuarioResponseDto = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  role: string | null;
  organizacoes?: OrganizacaoDto[];
};
