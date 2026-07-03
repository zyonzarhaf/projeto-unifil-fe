export type Etapa = {
  id: number;
  descricao: string;
  metodologiaId: number;
  metodologiaDescricao: string | null;
  ordem: number | null;
  duracao: number | null;
};
