export type UsuarioCreationForm = {
  confirmacaoDaSenha: string;
  email: string;
  nome: string;
  senha: string;
  sobrenome: string;
  usuario: string;
  organizacaoIds?: number[] | undefined;
  role?: string | null | undefined;
};
