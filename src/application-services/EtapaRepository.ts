import type { Etapa } from "@/domain-model";
import type { EtapaCreationDto } from "@/infrastructure/EtapaCreationDto";
import type { CanonicalResponse } from "@/types";

export type EtapaRepository = {
  findEtapas: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Etapa>>;
  getEtapaById: (id: number) => Promise<CanonicalResponse<Etapa>>;
  createEtapa: (dto: EtapaCreationDto) => Promise<CanonicalResponse<Etapa>>;
  updateEtapaById: (id: number, dto: Partial<EtapaCreationDto>) => Promise<CanonicalResponse<Etapa>>;
  deleteEtapaById: (id: number) => Promise<void>;
};
