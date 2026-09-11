import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuth, useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };
type Options = { projetosCtx?: QueryConfig };

const useProjetoCtxService = ({
  projetosCtx = { enabled: false },
}: Options = {}) => {
  const projetoCtxService = useDIContainer("projetoCtxService");
  const queryClient = useQueryClient();
  const { refreshAuth } = useAuth();

  const projetosCtxQuery = useQuery({
    queryKey: ["projetos-context"],
    queryFn: () => projetoCtxService.findProjetosCtx(),
    enabled: projetosCtx.enabled,
  });

  const projetoCtxMutation = useMutation({
    mutationFn: (projetoId: number) =>
      projetoCtxService.switchProjetoCtx(projetoId),
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => {
          const key = query.queryKey[0];
          return key !== "projetos-context";
        },
      });
      refreshAuth();
    },
    onError: (error: Error) => {
      notifications.show({
        title: "Projetos",
        message: error.message,
        color: "red",
      });
    },
  });

  return {
    projetosCtx: {
      data: projetosCtxQuery.data,
      error: projetosCtxQuery.error,
      isError: projetosCtxQuery.isError,
      isPending: projetosCtxQuery.isPending,
      refetch: projetosCtxQuery.refetch,
    },
    projetoCtxMutation,
  };
};

export default useProjetoCtxService;
