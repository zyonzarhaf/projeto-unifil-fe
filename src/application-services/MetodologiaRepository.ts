import type { Metodologia } from "@/domain-model";
import type { MetodologiaCreationDto } from "@/infrastructure/MetodologiaCreationDto";
import type { CanonicalResponse } from "@/types";

export type MetodologiaRepository = {
  findMetodologias: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Metodologia>>;
  getMetodologiaById: (id: number) => Promise<CanonicalResponse<Metodologia>>;
  createMetodologia: (dto: MetodologiaCreationDto) => Promise<CanonicalResponse<Metodologia>>;
  updateMetodologiaById: (id: number, dto: Partial<MetodologiaCreationDto>) => Promise<CanonicalResponse<Metodologia>>;
  deleteMetodologiaById: (id: number) => Promise<void>;
};
