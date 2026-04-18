import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { useService } from "@/ui/context";

import type { UsuarioCreationDto, UsuarioLoginDto } from "../../infrastructure";

type Options = {
  me?: { enabled: boolean };
};

const useAuthenticationService = ({ me = { enabled: false } }: Options = {}) => {
  const authenticationService = useService("authenticationService");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: () => authenticationService.me(),
    enabled: me.enabled,
  });

  const handleSuccess = (message: string, redirectTo?: string) => {
    notifications.show({ title: "Sucesso", message, color: "green" });
    if (redirectTo) navigate(redirectTo);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Erro", message: error.message, color: "red" });
  };

  const loginMutation = useMutation({
    mutationFn: (dto: UsuarioLoginDto) => authenticationService.login(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      handleSuccess("Login realizado com sucesso", "/tenants");
    },
    onError: handleError,
  });

  const logoutMutation = useMutation({
    mutationFn: () => authenticationService.logout(),
    onSuccess: () => {
      queryClient.clear();
      handleSuccess("Logout realizado com sucesso", "/");
    },
    onError: handleError,
  });

  const registerMutation = useMutation({
    mutationFn: (dto: UsuarioCreationDto) => authenticationService.register(dto),
    onSuccess: () => handleSuccess("Usuário registrado com sucesso", "/"),
    onError: handleError,
  });

  return {
    me: {
      data: meQuery.data,
      error: meQuery.error,
      isError: meQuery.isError,
      isPending: meQuery.isPending,
      refetch: meQuery.refetch,
    },
    loginMutation,
    logoutMutation,
    registerMutation,
  };
};

export default useAuthenticationService;
