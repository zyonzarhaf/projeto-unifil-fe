import type { Projeto } from "@/domain-model";
import type { CanonicalResponse } from "@/types";

export type ProjetoRepository = {
  findProjetos: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Projeto>>;
  getProjetoById: (id: number) => Promise<CanonicalResponse<Projeto>>;
  createProjeto: (dto: unknown) => Promise<CanonicalResponse<Projeto>>;
  updateProjetoById: (id: number, dto: unknown) => Promise<CanonicalResponse<Projeto>>;
  deleteProjetoById: (id: number) => Promise<void>;
};
