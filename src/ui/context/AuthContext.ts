import type { UseMutationResult } from "@tanstack/react-query";
import { createContext } from "react";

import type {
  EsqueciASenhaInputDto,
  LoginInputDto,
  RedefinicaoDeSenhaInputDto,
} from "@/core/application-services/types";
import type { UsuarioAutenticado } from "@/core/domain-model/types";

type AuthContextValue = {
  user: UsuarioAutenticado | null;
  isPending: boolean;
  loginMutation: UseMutationResult<
    UsuarioAutenticado | null,
    Error,
    LoginInputDto
  >;
  logoutMutation: UseMutationResult<UsuarioAutenticado | null, Error, void>;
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
