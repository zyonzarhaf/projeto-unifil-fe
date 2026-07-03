export type TarefaResponseDto = {
  id: number;
  projeto_id: number;
  status_id: number;
  usuario_id: number | null;
  etapa_id: number | null;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  prioridade: string | null;
  projeto_titulo: string | null;
  status_descricao: string | null;
  etapa_descricao: string | null;
  usuario_nome: string | null;
};
