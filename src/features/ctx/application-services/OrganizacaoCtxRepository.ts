import type { CanonicalResponse } from "@/types";

import type { OrganizacaoCtx } from "../domain-model";

export type OrganizacaoCtxRepository = {
  findOrganizacoesCtx: (
    params?: Record<string, unknown>
  ) => Promise<CanonicalResponse<OrganizacaoCtx>>;
  switchOrganizacaoCtx: (organizacaoId: number) => Promise<void>;
};
