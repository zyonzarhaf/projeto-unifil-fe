export type Projeto = {
  id: number;
  metodologiaId: number;
  statusId: number;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
  tarefasCount: number | null;
  metodologiaDescricao: string | null;
  statusDescricao: string | null;
};
