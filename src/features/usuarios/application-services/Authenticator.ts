import type { CanonicalResponse } from "@/types";

import type { Me } from "../domain-model";
import type { UsuarioCreationDto, UsuarioLoginDto } from "../infrastructure";

export type Authenticator = {
  login: (dto: UsuarioLoginDto) => Promise<void>;
  logout: () => Promise<void>;
  register: (dto: UsuarioCreationDto) => Promise<void>;
  me: () => Promise<CanonicalResponse<Me>>;
};
