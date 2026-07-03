import type { Papel } from "@/domain-model";
import type { PapelCreationDto } from "@/infrastructure/PapelCreationDto";
import type { CanonicalResponse } from "@/types";

export type PapelRepository = {
  findPapeis: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Papel>>;
  getPapelById: (id: number) => Promise<CanonicalResponse<Papel>>;
  createPapel: (dto: PapelCreationDto) => Promise<CanonicalResponse<Papel>>;
  updatePapelById: (id: number, dto: Partial<PapelCreationDto>) => Promise<CanonicalResponse<Papel>>;
  deletePapelById: (id: number) => Promise<void>;
};
