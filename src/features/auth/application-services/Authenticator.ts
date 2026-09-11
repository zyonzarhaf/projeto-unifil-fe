import type {
  EsqueciASenhaDto,
  LoginDto,
  RedefinicaoDeSenhaDto,
} from "../infrastructure";

export type Authenticator = {
  forgotPassword: (dto: EsqueciASenhaDto) => Promise<void>;
  login: (dto: LoginDto) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (dto: RedefinicaoDeSenhaDto) => Promise<void>;
};
