export type EtapaResponseDto = {
  id: number;
  metodologia_id: number;
  descricao: string;
  ordem: number | null;
  duracao: number | null;
  metodologia_descricao: string | null;
};
