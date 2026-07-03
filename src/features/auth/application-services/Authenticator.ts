import type { CanonicalResponse } from "@/types";

import type { Me } from "../domain-model";
import type {
  EsqueciASenhaDto,
  LoginDto,
  RedefinicaoDeSenhaDto,
} from "../infrastructure";

export type Authenticator = {
  forgotPassword: (dto: EsqueciASenhaDto) => Promise<void>;
  login: (dto: LoginDto) => Promise<void>;
  logout: () => Promise<void>;
  me: () => Promise<CanonicalResponse<Me>>;
  resetPassword: (dto: RedefinicaoDeSenhaDto) => Promise<void>;
};
