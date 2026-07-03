import type { EsqueciASenhaDto } from "./EsqueciASenhaDto";
import type { EsqueciASenhaForm } from "./EsqueciASenhaForm";
import type { LoginDto } from "./LoginDto";
import type { LoginForm } from "./LoginForm";
import type { RedefinicaoDeSenhaDto } from "./RedefinicaoDeSenhaDto";
import type { RedefinicaoDeSenhaForm } from "./RedefinicaoDeSenhaForm";

const AuthenticationMapper = {
  toLoginDto: (form: LoginForm): LoginDto => ({
    email: form.email,
    password: form.senha,
  }),

  toEsqueciASenhaDto: (form: EsqueciASenhaForm): EsqueciASenhaDto => ({
    email: form.email,
  }),

  toRedefinicaoDeSenhaDto: (
    form: RedefinicaoDeSenhaForm
  ): RedefinicaoDeSenhaDto => ({
    email: form.email,
    password: form.senha,
    password_confirmation: form.confirmacaoDaSenha,
    token: form.token,
  }),
};

export default AuthenticationMapper;
