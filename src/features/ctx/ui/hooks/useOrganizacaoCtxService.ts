import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };
type Options = { organizacoesCtx?: QueryConfig };

const useOrganizacaoCtxService = ({
  organizacoesCtx = { enabled: false },
}: Options = {}) => {
  const organizacaoCtxService = useService("organizacaoCtxService");
  const queryClient = useQueryClient();

  const organizacoesCtxQuery = useQuery({
    queryKey: ["organizacoes-context"],
    queryFn: () => organizacaoCtxService.findOrganizacoesCtx(),
    enabled: organizacoesCtx.enabled,
  });

  const organizacaoCtxMutation = useMutation({
    mutationFn: (organizacaoId: number) =>
      organizacaoCtxService.switchOrganizacaoCtx(organizacaoId),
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

export default useOrganizacaoCtxService;
