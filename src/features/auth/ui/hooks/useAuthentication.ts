import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

import type { Me } from "../../domain-model";
import type { LoginDto } from "../../infrastructure";

type QueryConfig = {
  enabled: boolean;
  params?: Record<string, unknown>;
};

type Options = {
  me?: QueryConfig;
  onLoginSuccess?: (me: Me) => void;
  onLogoutSuccess?: () => void;
};

const useAuthentication = ({
  me = { enabled: false },
  onLoginSuccess,
  onLogoutSuccess,
}: Options = {}) => {
  const authenticator = useDIContainer("authenticator");
  const queryClient = useQueryClient();

  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: () => authenticator.me(),
    enabled: me.enabled,
    retry: false,
  });

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Erro", message: error.message, color: "red" });
  };

  const loginMutation = useMutation({
    mutationFn: (dto: LoginDto) => authenticator.login(dto),
    onSuccess: async () => {
      const meData = await queryClient.fetchQuery({
        queryKey: ["me"],
        queryFn: () => authenticator.me(),
      });
      const user = meData?.items[0];
      if (user) onLoginSuccess?.(user);
    },
    onError: (error) => {
      const err = error as unknown as {
        status?: number;
        validation?: Record<string, string>;
      };
      if (err.status === 422 && err.validation?.email) return;
      handleMutationError(error);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authenticator.logout(),
    onSuccess: async () => {
      await queryClient.resetQueries({ queryKey: ["me"], exact: true });
      queryClient.clear();
      onLogoutSuccess?.();
    },
    onError: handleMutationError,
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
  };
};

export default useAuthentication;
