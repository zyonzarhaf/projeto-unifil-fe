export type ProjetoCreationDto = {
  metodologia_id: number | null;
  status_id: number | null;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
};
