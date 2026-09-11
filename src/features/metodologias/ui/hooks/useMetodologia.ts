import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { MetodologiaCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  metodologia?: QueryConfig;
  metodologias?: QueryConfig;
  metodologiasInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useMetodologia = ({
  id = undefined,
  metodologia = { enabled: false },
  metodologias = { enabled: false, params: {} },
  metodologiasInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const metodologiaRepository = useDIContainer("metodologiaRepository");
  const queryClient = useQueryClient();

  const metodologiaQuery = useQuery({
    queryKey: ["metodologia", id],
    queryFn: () => metodologiaRepository.getMetodologiaById(Number(id)),
    enabled: metodologia.enabled && !!id,
  });

  const metodologiasQuery = useQuery({
    queryKey: ["metodologias", metodologias.params],
    queryFn: () => metodologiaRepository.findMetodologias(metodologias.params),
    enabled: metodologias.enabled,
  });

  const metodologiasInfiniteQuery = useInfiniteQuery({
    queryKey: ["metodologias", "infinite", metodologiasInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      metodologiaRepository.findMetodologias({ ...metodologiasInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: metodologiasInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Metodologias", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["metodologias"] });
    queryClient.invalidateQueries({ queryKey: ["metodologia"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Metodologias", message: error.message, color: "red" });
  };

  const createMetodologiaMutation = useMutation({
    mutationFn: (dto: MetodologiaCreationDto) => metodologiaRepository.createMetodologia(dto),
    onSuccess: () =>
      handleMutationSuccess("Metodologia criada com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateMetodologiaMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<MetodologiaCreationDto> }) =>
      metodologiaRepository.updateMetodologiaById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Metodologia atualizada com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteMetodologiaMutation = useMutation({
    mutationFn: (id: number) => metodologiaRepository.deleteMetodologiaById(id),
    onSuccess: () =>
      handleMutationSuccess("Metodologia removida com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
  });

  return {
    metodologia: {
      data: metodologiaQuery.data,
      error: metodologiaQuery.error,
      isError: metodologiaQuery.isError,
      isPending: metodologiaQuery.isPending,
    },
    metodologias: {
      data: metodologiasQuery.data,
      error: metodologiasQuery.error,
      isError: metodologiasQuery.isError,
      isPending: metodologiasQuery.isPending,
      refetch: metodologiasQuery.refetch,
    },
    metodologiasInfinite: {
      data: metodologiasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: metodologiasInfiniteQuery.fetchNextPage,
      hasNextPage: metodologiasInfiniteQuery.hasNextPage,
      isFetchingNextPage: metodologiasInfiniteQuery.isFetchingNextPage,
      isPending: metodologiasInfiniteQuery.isPending,
    },
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
  };
};

export default useMetodologia;
