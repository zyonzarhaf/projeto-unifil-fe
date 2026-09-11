import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { PapelCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  papel?: QueryConfig;
  papeis?: QueryConfig;
  papeisInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const usePapel = ({
  id = undefined,
  papel = { enabled: false },
  papeis = { enabled: false, params: {} },
  papeisInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const papelRepository = useDIContainer("papelRepository");
  const queryClient = useQueryClient();

  const papelQuery = useQuery({
    queryKey: ["papel", id],
    queryFn: () => papelRepository.getPapelById(Number(id)),
    enabled: papel.enabled && !!id,
  });

  const papeisQuery = useQuery({
    queryKey: ["papeis", papeis.params],
    queryFn: () => papelRepository.findPapeis(papeis.params),
    enabled: papeis.enabled,
  });

  const papeisInfiniteQuery = useInfiniteQuery({
    queryKey: ["papeis", "infinite", papeisInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      papelRepository.findPapeis({ ...papeisInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: papeisInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Papéis", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["papeis"] });
    queryClient.invalidateQueries({ queryKey: ["papel"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Papéis", message: error.message, color: "red" });
  };

  const createPapelMutation = useMutation({
    mutationFn: (dto: PapelCreationDto) => papelRepository.createPapel(dto),
    onSuccess: () =>
      handleMutationSuccess("Papel criado com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updatePapelMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<PapelCreationDto> }) =>
      papelRepository.updatePapelById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Papel atualizado com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deletePapelMutation = useMutation({
    mutationFn: (id: number) => papelRepository.deletePapelById(id),
    onSuccess: () =>
      handleMutationSuccess("Papel removido com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
  });

  return {
    papel: {
      data: papelQuery.data,
      error: papelQuery.error,
      isError: papelQuery.isError,
      isPending: papelQuery.isPending,
    },
    papeis: {
      data: papeisQuery.data,
      error: papeisQuery.error,
      isError: papeisQuery.isError,
      isPending: papeisQuery.isPending,
      refetch: papeisQuery.refetch,
    },
    papeisInfinite: {
      data: papeisInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: papeisInfiniteQuery.fetchNextPage,
      hasNextPage: papeisInfiniteQuery.hasNextPage,
      isFetchingNextPage: papeisInfiniteQuery.isFetchingNextPage,
      isPending: papeisInfiniteQuery.isPending,
    },
    createPapelMutation,
    updatePapelMutation,
    deletePapelMutation,
  };
};

export default usePapel;
