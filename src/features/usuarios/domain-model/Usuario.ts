type Organizacao = { id: number; nome: string };

export type Usuario = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  role: string | null;
  organizacoes?: Organizacao[];
};
