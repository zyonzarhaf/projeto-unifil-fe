import type { EtapaResponseDto } from "./EtapaResponseDto";

export type MetodologiaResponseDto = {
  id: number;
  descricao: string;
  etapas?: EtapaResponseDto[];
};
