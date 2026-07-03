import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { TarefaCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  tarefa?: QueryConfig;
  tarefas?: QueryConfig;
  tarefasInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useTarefaService = ({
  id = undefined,
  tarefa = { enabled: false },
  tarefas = { enabled: false, params: {} },
  tarefasInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const tarefaService = useService("tarefaService");
  const queryClient = useQueryClient();

  const tarefaQuery = useQuery({
    queryKey: ["tarefa", id],
    queryFn: () => tarefaService.getTarefaById(Number(id)),
    enabled: tarefa.enabled && !!id,
  });

  const tarefasQuery = useQuery({
    queryKey: ["tarefas", tarefas.params],
    queryFn: () => tarefaService.findTarefas(tarefas.params),
    enabled: tarefas.enabled,
  });

  const tarefasInfiniteQuery = useInfiniteQuery({
    queryKey: ["tarefas", "infinite", tarefasInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      tarefaService.findTarefas({ ...tarefasInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: tarefasInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Tarefas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["tarefas"] });
    queryClient.invalidateQueries({ queryKey: ["tarefa"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Tarefas", message: error.message, color: "red" });
  };

  const createTarefaMutation = useMutation({
    mutationFn: (dto: TarefaCreationDto) => tarefaService.createTarefa(dto),
    onSuccess: () =>
      handleMutationSuccess("Tarefa criada com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateTarefaMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<TarefaCreationDto> }) =>
      tarefaService.updateTarefaById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Tarefa atualizada com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteTarefaMutation = useMutation({
    mutationFn: (id: number) => tarefaService.deleteTarefaById(id),
    onSuccess: () =>
      handleMutationSuccess("Tarefa removida com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
  });

  return {
    tarefa: {
      data: tarefaQuery.data,
      error: tarefaQuery.error,
      isError: tarefaQuery.isError,
      isPending: tarefaQuery.isPending,
    },
    tarefas: {
      data: tarefasQuery.data,
      error: tarefasQuery.error,
      isError: tarefasQuery.isError,
      isPending: tarefasQuery.isPending,
      refetch: tarefasQuery.refetch,
    },
    tarefasInfinite: {
      data: tarefasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: tarefasInfiniteQuery.fetchNextPage,
      hasNextPage: tarefasInfiniteQuery.hasNextPage,
      isFetchingNextPage: tarefasInfiniteQuery.isFetchingNextPage,
      isPending: tarefasInfiniteQuery.isPending,
    },
    createTarefaMutation,
    updateTarefaMutation,
    deleteTarefaMutation,
  };
};

export default useTarefaService;
