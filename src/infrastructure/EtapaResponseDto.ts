import type { MetodologiaResponseDto } from "./MetodologiaResponseDto";

export type EtapaResponseDto = {
  id: number;
  descricao: string;
  metodologia_id: number;
  duracao: number | null;
  data_inicio: string | null;
  data_fim: string | null;
  ordem: number | null;
  metodologia?: MetodologiaResponseDto;
};
