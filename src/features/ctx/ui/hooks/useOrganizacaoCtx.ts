import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };
type Options = { organizacoesCtx?: QueryConfig };

const useOrganizacaoCtx = ({
  organizacoesCtx = { enabled: false },
}: Options = {}) => {
  const organizacaoCtxRepository = useDIContainer("organizacaoCtxRepository");
  const queryClient = useQueryClient();

  const organizacoesCtxQuery = useQuery({
    queryKey: ["organizacoes-context"],
    queryFn: () => organizacaoCtxRepository.findOrganizacoesCtx(),
    enabled: organizacoesCtx.enabled,
  });

  const organizacaoCtxMutation = useMutation({
    mutationFn: (organizacaoId: number) =>
      organizacaoCtxRepository.switchOrganizacaoCtx(organizacaoId),
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => {
          const key = query.queryKey[0];
          return key !== "me" && key !== "organizacoes-context";
        },
      });
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
    onError: (error: Error) => {
      notifications.show({
        title: "Organizações",
        message: error.message,
        color: "red",
      });
    },
  });

  return {
    organizacoesCtx: {
      data: organizacoesCtxQuery.data,
      error: organizacoesCtxQuery.error,
      isError: organizacoesCtxQuery.isError,
      isPending: organizacoesCtxQuery.isPending,
      refetch: organizacoesCtxQuery.refetch,
    },
    organizacaoCtxMutation,
  };
};

export default useOrganizacaoCtx;
