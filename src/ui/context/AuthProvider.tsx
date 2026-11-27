import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

import type {
  EsqueciASenhaInputDto,
  LoginInputDto,
  RedefinicaoDeSenhaInputDto,
} from "@/core/application-services/types";
import type { UsuarioAutenticado } from "@/core/domain-model/types";
import type { CustomError } from "@/core/infrastructure/http/apiClient";

import { AuthContext } from "./AuthContext";
import { useAppDependenciesContainer } from "./useAppDependenciesContainer";

type Props = { children: React.ReactNode };

const handleMutationError = (error: Error, title = "Erro") => {
  notifications.show({ title, message: error.message, color: "red" });
};

export const AuthProvider = ({ children }: Props) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const autenticador = appDependenciesContainer.resolve("autenticador");
  const queryClient = useQueryClient();
  const [user, setUser] = useState<UsuarioAutenticado | null>(null);
  const [isPending, setIsPending] = useState(true);

  const recarregarSessao = useCallback(
    () => setUser(autenticador.usuarioAutenticado()),
    [autenticador]
  );

  useEffect(() => {
    setUser(autenticador.usuarioAutenticado());
    setIsPending(false);
  }, [autenticador]);

  const loginMutation = useMutation({
    mutationFn: (form: LoginInputDto) => autenticador.entrar(form),
    onSuccess: setUser,
    onError: (error) => {
      const err = error as unknown as CustomError;
      if (err.status === 422 && err.validation?.email?.[0]) return;

      handleMutationError(error);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => autenticador.sair(),
    onSuccess: (usuario) => {
      setUser(usuario);
      queryClient.removeQueries();
    },
    onError: (error) => handleMutationError(error),
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: (form: EsqueciASenhaInputDto) =>
      autenticador.esqueciASenha(form),
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (form: RedefinicaoDeSenhaInputDto) =>
      autenticador.redefinirSenha(form),
  });

  const value = useMemo(
    () => ({
      user,
      isPending,
      loginMutation,
      logoutMutation,
      forgotPasswordMutation,
      resetPasswordMutation,
      recarregarSessao,
    }),
    [
      user,
      isPending,
      loginMutation,
      logoutMutation,
      forgotPasswordMutation,
      resetPasswordMutation,
      recarregarSessao,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
