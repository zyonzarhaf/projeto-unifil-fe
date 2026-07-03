import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  tarefa?: QueryConfig;
  tarefas?: QueryConfig;
  tarefasInfinite?: QueryConfig;
};

const useTarefaService = ({
  id = undefined,
  tarefa = { enabled: false },
  tarefas = { enabled: false },
  tarefasInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const tarefaService = useService("tarefaService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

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

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Tarefas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["tarefas"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Tarefas", message: error.message, color: "red" });
  };

  const createTarefaMutation = useMutation({
    mutationFn: (dto: unknown) => tarefaService.createTarefa(dto),
    onSuccess: () => handleSuccess("Tarefa criada com sucesso!", true),
    onError: handleError,
  });

  const updateTarefaMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: unknown }) =>
      tarefaService.updateTarefaById(Number(id), dto),
    onSuccess: () => handleSuccess("Tarefa atualizada com sucesso!", true),
    onError: handleError,
  });

  const deleteTarefaMutation = useMutation({
    mutationFn: (id: number) => tarefaService.deleteTarefaById(id),
    onSuccess: () => handleSuccess("Tarefa removida com sucesso!"),
    onError: handleError,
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
