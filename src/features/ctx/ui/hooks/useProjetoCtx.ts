import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };
type Options = { projetosCtx?: QueryConfig };

const useProjetoCtx = ({
  projetosCtx = { enabled: false },
}: Options = {}) => {
  const projetoCtxRepository = useDIContainer("projetoCtxRepository");
  const queryClient = useQueryClient();

  const projetosCtxQuery = useQuery({
    queryKey: ["projetos-context"],
    queryFn: () => projetoCtxRepository.findProjetosCtx(),
    enabled: projetosCtx.enabled,
  });

  const projetoCtxMutation = useMutation({
    mutationFn: (projetoId: number) =>
      projetoCtxRepository.switchProjetoCtx(projetoId),
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => {
          const key = query.queryKey[0];
          return key !== "me" && key !== "projetos-context";
        },
      });
      queryClient.invalidateQueries({ queryKey: ["me"] });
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

export default useProjetoCtx;
