import { notifications } from "@mantine/notifications";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { useAuth, useDIContainer } from "@/ui/context";

type QueryConfig = {
  enabled: boolean;
  params?: Record<string, unknown>;
};

type Options = {
  projetosCtx?: QueryConfig;
  projetosCtxInfinite?: QueryConfig;
};

const useProjetoCtx = ({
  projetosCtx = { enabled: false },
  projetosCtxInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const projetoCtxRepository = useDIContainer("projetoCtxRepository");
  const queryClient = useQueryClient();
  const { refreshAuth } = useAuth();

  const projetosCtxQuery = useQuery({
    queryKey: ["projetos-context"],
    queryFn: () => projetoCtxRepository.findProjetosCtx(),
    enabled: projetosCtx.enabled,
  });

  const projetosCtxInfiniteQuery = useInfiniteQuery({
    queryKey: ["projetos-context", "infinite", projetosCtxInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      projetoCtxService.findProjetosCtx({
        ...projetosCtxInfinite.params,
        page: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination &&
      lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: projetosCtxInfinite.enabled,
  });

  const projetoCtxMutation = useMutation({
    mutationFn: (projetoId: number) =>
      projetoCtxRepository.switchProjetoCtx(projetoId),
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
    projetosCtxInfinite: {
      data: projetosCtxInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: projetosCtxInfiniteQuery.fetchNextPage,
      hasNextPage: projetosCtxInfiniteQuery.hasNextPage,
      isFetchingNextPage: projetosCtxInfiniteQuery.isFetchingNextPage,
      isPending: projetosCtxInfiniteQuery.isPending,
    },
    projetoCtxMutation,
  };
};

export default useProjetoCtx;
