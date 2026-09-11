import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { EtapaCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  etapa?: QueryConfig;
  etapas?: QueryConfig;
  etapasInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useEtapa = ({
  id = undefined,
  etapa = { enabled: false },
  etapas = { enabled: false, params: {} },
  etapasInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const etapaRepository = useDIContainer("etapaRepository");
  const queryClient = useQueryClient();

  const etapaQuery = useQuery({
    queryKey: ["etapa", id],
    queryFn: () => etapaRepository.getEtapaById(Number(id)),
    enabled: etapa.enabled && !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", etapas.params],
    queryFn: () => etapaRepository.findEtapas(etapas.params),
    enabled: etapas.enabled,
  });

  const etapasInfiniteQuery = useInfiniteQuery({
    queryKey: ["etapas", "infinite", etapasInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      etapaRepository.findEtapas({ ...etapasInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: etapasInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Etapas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["etapas"] });
    queryClient.invalidateQueries({ queryKey: ["etapa"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Etapas", message: error.message, color: "red" });
  };

  const createEtapaMutation = useMutation({
    mutationFn: (dto: EtapaCreationDto) => etapaRepository.createEtapa(dto),
    onSuccess: () =>
      handleMutationSuccess("Etapa criada com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateEtapaMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<EtapaCreationDto> }) =>
      etapaRepository.updateEtapaById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Etapa atualizada com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteEtapaMutation = useMutation({
    mutationFn: (id: number) => etapaRepository.deleteEtapaById(id),
    onSuccess: () =>
      handleMutationSuccess("Etapa removida com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
  });

  return {
    etapa: {
      data: etapaQuery.data,
      error: etapaQuery.error,
      isError: etapaQuery.isError,
      isPending: etapaQuery.isPending,
    },
    etapas: {
      data: etapasQuery.data,
      error: etapasQuery.error,
      isError: etapasQuery.isError,
      isPending: etapasQuery.isPending,
      refetch: etapasQuery.refetch,
    },
    etapasInfinite: {
      data: etapasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: etapasInfiniteQuery.fetchNextPage,
      hasNextPage: etapasInfiniteQuery.hasNextPage,
      isFetchingNextPage: etapasInfiniteQuery.isFetchingNextPage,
      isPending: etapasInfiniteQuery.isPending,
    },
    createEtapaMutation,
    updateEtapaMutation,
    deleteEtapaMutation,
  };
};

export default useEtapa;
