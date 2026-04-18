import type { Tenant } from "@/features/tenants/domain-model";

import type { Usuario } from "./Usuario";

export type Me = {
  usuario: Usuario | null;
  tenant: Tenant | null;
};
