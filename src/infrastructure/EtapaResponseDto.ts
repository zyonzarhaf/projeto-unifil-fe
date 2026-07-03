export type EtapaResponseDto = {
  id: number;
  metodologia_id: number;
  descricao: string;
  ordem: number | null;
  duracao: number | null;
  metodologia?: { id: number; descricao: string };
};
