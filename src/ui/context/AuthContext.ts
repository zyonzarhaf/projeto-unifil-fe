import type { UseMutationResult } from "@tanstack/react-query";
import { createContext } from "react";

import type {
  EsqueciASenhaInputDto,
  LoginInputDto,
  RedefinicaoDeSenhaInputDto,
  UsuarioAutenticadoOutputDto,
} from "@/core/application-services/types";

type AuthContextValue = {
  user: UsuarioAutenticadoOutputDto | null;
  isPending: boolean;
  loginMutation: UseMutationResult<
    UsuarioAutenticadoOutputDto | null,
    Error,
    LoginInputDto
  >;
  logoutMutation: UseMutationResult<
    UsuarioAutenticadoOutputDto | null,
    Error,
    void
  >;
  forgotPasswordMutation: UseMutationResult<void, Error, EsqueciASenhaInputDto>;
  resetPasswordMutation: UseMutationResult<
    void,
    Error,
    RedefinicaoDeSenhaInputDto
  >;
  // Relê o usuário do cookie; para quem reemite o token (troca de
  // organização/projeto, edição do perfil)
  recarregarSessao: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
