import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";

import type { CustomError } from "@/infrastructure/api-client";
import { useAuth, useDIContainer } from "@/ui/context";

import type { LoginDto } from "../../infrastructure";

type Options = {
  onLoginSuccess?: () => void;
  onLogoutSuccess?: () => void;
};

const useAuthentication = ({
  onLoginSuccess,
  onLogoutSuccess,
}: Options = {}) => {
  const authenticator = useDIContainer("authenticator");
  const { refreshAuth } = useAuth();

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Erro", message: error.message, color: "red" });
  };

  const loginMutation = useMutation({
    mutationFn: (dto: LoginDto) => authenticator.login(dto),
    onSuccess: () => {
      refreshAuth();
      onLoginSuccess?.();
    },
    onError: (error) => {
      const err = error as unknown as CustomError;
      if (err.status === 422 && err.validation?.email?.[0]) return;
      handleMutationError(error);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authenticator.logout(),
    onSuccess: () => {
      refreshAuth();
      onLogoutSuccess?.();
    },
    onError: handleMutationError,
  });

  return { loginMutation, logoutMutation };
};

export default useAuthentication;
