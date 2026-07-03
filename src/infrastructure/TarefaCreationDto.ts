export type TarefaCreationDto = {
  projeto_id: number | null;
  status_id: number | null;
  user_id: number | null;
  etapa_id: number | null;
  titulo: string;
  descricao?: string | null | undefined;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
};
