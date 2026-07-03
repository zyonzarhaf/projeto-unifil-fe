export type Tarefa = {
  id: number;
  projetoId: number;
  statusId: number;
  usuarioId: number | null;
  etapaId: number | null;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  prioridade: string | null;
  projetoTitulo: string | null;
  statusDescricao: string | null;
  etapaDescricao: string | null;
  usuarioNome: string | null;
};
