export type Me = {
  organizacaoId: number | null;
  organizacaoNome: string | null;
  projetoId: number | null;
  projetoTitulo: string | null;
  usuarioEmail: string;
  usuarioId: number;
  usuarioNome: string;
  usuarioSobrenome: string;
  usuarioUsuario: string | null;
  usuarioPapel: string | null;
  usuarioPermissoes: string[];
};
