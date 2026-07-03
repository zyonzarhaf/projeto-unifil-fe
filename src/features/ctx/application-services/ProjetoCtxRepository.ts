import type { CanonicalResponse } from "@/types";

import type { ProjetoCtx } from "../domain-model";

export type ProjetoCtxRepository = {
  findProjetosCtx: (
    params?: Record<string, unknown>
  ) => Promise<CanonicalResponse<ProjetoCtx>>;
  switchProjetoCtx: (projetoId: number) => Promise<void>;
};
