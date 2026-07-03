export type TarefaCreationForm = {
  projetoId: number | null;
  statusId: number | null;
  usuarioId: number | null;
  etapaId: number | null;
  titulo: string;
  descricao?: string | null | undefined;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
};
