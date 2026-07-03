export type ProjetoResponseDto = {
  id: number;
  metodologia_id: number;
  status_id: number;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
  tarefas_count: number | null;
  metodologia_descricao: string | null;
  status_descricao: string | null;
};
