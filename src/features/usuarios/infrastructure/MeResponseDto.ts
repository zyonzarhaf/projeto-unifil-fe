export type MeResponseDto = {
  usuario: {
    id: number;
    nome: string;
    sobrenome: string;
    usuario: string;
    email: string;
  } | null;
  tenant: {
    id: number;
    nome: string;
    email: string | null;
  } | null;
};
