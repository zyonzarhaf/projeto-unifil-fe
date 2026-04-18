export type ProjetoCreationForm = {
  metodologiaId: number | null;
  statusId: number | null;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
};
