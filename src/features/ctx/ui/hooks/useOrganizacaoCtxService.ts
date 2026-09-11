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
  organizacoesCtx?: QueryConfig;
  organizacoesCtxInfinite?: QueryConfig;
};

const useOrganizacaoCtxService = ({
  organizacoesCtx = { enabled: false },
  organizacoesCtxInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const organizacaoCtxService = useDIContainer("organizacaoCtxService");
  const queryClient = useQueryClient();
  const { refreshAuth } = useAuth();

  const organizacoesCtxQuery = useQuery({
    queryKey: ["organizacoes-context"],
    queryFn: () => organizacaoCtxService.findOrganizacoesCtx(),
    enabled: organizacoesCtx.enabled,
  });

  const organizacoesCtxInfiniteQuery = useInfiniteQuery({
    queryKey: ["organizacoes-context", "infinite", organizacoesCtxInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      organizacaoCtxService.findOrganizacoesCtx({
        ...organizacoesCtxInfinite.params,
        page: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination &&
      lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: organizacoesCtxInfinite.enabled,
  });

  const organizacaoCtxMutation = useMutation({
    mutationFn: (organizacaoId: number) =>
      organizacaoCtxService.switchOrganizacaoCtx(organizacaoId),
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => {
          const key = query.queryKey[0];
          return key !== "organizacoes-context";
        },
      });
      refreshAuth();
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
    organizacoesCtxInfinite: {
      data: organizacoesCtxInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: organizacoesCtxInfiniteQuery.fetchNextPage,
      hasNextPage: organizacoesCtxInfiniteQuery.hasNextPage,
      isFetchingNextPage: organizacoesCtxInfiniteQuery.isFetchingNextPage,
      isPending: organizacoesCtxInfiniteQuery.isPending,
    },
    organizacaoCtxMutation,
  };
};

export default useOrganizacaoCtxService;
