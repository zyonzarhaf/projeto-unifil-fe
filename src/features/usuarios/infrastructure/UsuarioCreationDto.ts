export type UsuarioCreationDto = {
  email: string;
  nome: string;
  password?: string | undefined;
  password_confirmation?: string | undefined;
  sobrenome: string;
  usuario?: string | null | undefined;
  organizacao_ids?: number[] | undefined;
  role?: string | null | undefined;
};
