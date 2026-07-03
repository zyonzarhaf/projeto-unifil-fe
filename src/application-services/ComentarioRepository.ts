import type { Comentario } from "@/domain-model";
import type { CanonicalResponse } from "@/types";

export type ComentarioRepository = {
  findComentarios: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Comentario>>;
  getComentarioById: (id: number) => Promise<CanonicalResponse<Comentario>>;
  createComentario: (dto: unknown) => Promise<CanonicalResponse<Comentario>>;
  updateComentarioById: (id: number, dto: unknown) => Promise<CanonicalResponse<Comentario>>;
  deleteComentarioById: (id: number) => Promise<void>;
};
