import type { Etapa } from "./Etapa";

export type Metodologia = {
  id: number;
  descricao: string;
  etapas: Etapa[] | null;
};
