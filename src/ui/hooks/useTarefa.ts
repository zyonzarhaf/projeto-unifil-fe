import { notifications } from "@mantine/notifications";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { getNextPageParam, queryKeys } from "@/config/reactQuery";
import type {
  ComentarioConsultaInputDto,
  ComentarioInputDto,
  EtapaConsultaInputDto,
  StatusConsultaInputDto,
  TarefaConsultaInputDto,
  TarefaInputDto,
  UsuarioConsultaInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  tarefa?: QueryConfig;
  tarefas?: ConsultaQueryConfig<TarefaConsultaInputDto>;
  tarefasInfinite?: ConsultaQueryConfig<TarefaConsultaInputDto>;
  comentarios?: ConsultaQueryConfig<ComentarioConsultaInputDto>;
  etapasInfinite?: ConsultaQueryConfig<EtapaConsultaInputDto>;
  statusListInfinite?: ConsultaQueryConfig<StatusConsultaInputDto>;
  usuariosInfinite?: ConsultaQueryConfig<UsuarioConsultaInputDto>;
};

export const useTarefa = ({
  id = undefined,
  tarefa = { enabled: false },
  tarefas = { enabled: false, consulta: {} },
  tarefasInfinite = { enabled: false, consulta: {} },
  comentarios = { enabled: false, consulta: {} },
  etapasInfinite = { enabled: false, consulta: {} },
  statusListInfinite = { enabled: false, consulta: {} },
  usuariosInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarTarefa = appDependenciesContainer.resolve("atualizarTarefa");
  const criarTarefa = appDependenciesContainer.resolve("criarTarefa");
  const excluirComentario =
    appDependenciesContainer.resolve("excluirComentario");
  const excluirTarefa = appDependenciesContainer.resolve("excluirTarefa");
  const listarComentarios =
    appDependenciesContainer.resolve("listarComentarios");
  const listarEtapas = appDependenciesContainer.resolve("listarEtapas");
  const listarStatus = appDependenciesContainer.resolve("listarStatus");
  const listarTarefas = appDependenciesContainer.resolve("listarTarefas");
  const listarUsuarios = appDependenciesContainer.resolve("listarUsuarios");
  const obterTarefa = appDependenciesContainer.resolve("obterTarefa");
  const atualizarComentario = appDependenciesContainer.resolve(
    "atualizarComentario"
  );
  const criarComentario = appDependenciesContainer.resolve("criarComentario");
  const queryClient = useQueryClient();

  const tarefaQuery = useQuery({
    queryKey: queryKeys.detalhe("tarefa", id),
    queryFn: () => obterTarefa(Number(id)),
    enabled: tarefa.enabled && !!id,
  });

  const tarefasQuery = useQuery({
    queryKey: queryKeys.lista("tarefa", tarefas.consulta),
    queryFn: () => listarTarefas(tarefas.consulta),
    enabled: tarefas.enabled,
    placeholderData: keepPreviousData,
  });

  const tarefasInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("tarefa", tarefasInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarTarefas({
        ...tarefasInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: tarefasInfinite.enabled,
  });

  const comentariosQuery = useQuery({
    queryKey: queryKeys.lista("comentario", comentarios.consulta),
    queryFn: () => listarComentarios(comentarios.consulta),
    enabled: comentarios.enabled,
  });

  const etapasInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("etapa", etapasInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarEtapas({
        ...etapasInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: etapasInfinite.enabled,
  });

  const statusListInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("status", statusListInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarStatus({
        ...statusListInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: statusListInfinite.enabled,
  });

  const usuariosInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("usuario", usuariosInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarUsuarios({
        ...usuariosInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: usuariosInfinite.enabled,
  });

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Tarefas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("tarefa") });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes("tarefa") });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard() });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Tarefas",
      message: error.message,
      color: "red",
    });
  };

  const handleComentarioMutationSuccess = (message: string) => {
    notifications.show({ title: "Comentários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("comentario") });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard() });
  };

  const handleComentarioMutationError = (error: Error) => {
    notifications.show({
      title: "Comentários",
      message: error.message,
      color: "red",
    });
  };

  const createTarefaMutation = useMutation({
    mutationFn: (form: TarefaInputDto) => criarTarefa(form),
    onSuccess: () => handleMutationSuccess("Tarefa criada com sucesso!"),
    onError: handleMutationError,
  });

  const updateTarefaMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: TarefaInputDto }) =>
      atualizarTarefa(Number(id), form),
    onSuccess: () => handleMutationSuccess("Tarefa atualizada com sucesso!"),
    onError: handleMutationError,
  });

  const deleteTarefaMutation = useMutation({
    mutationFn: (id: number) => excluirTarefa(id),
    onSuccess: () => handleMutationSuccess("Tarefa removida com sucesso!"),
    onError: handleMutationError,
  });

  const createComentarioMutation = useMutation({
    mutationFn: (form: ComentarioInputDto) => criarComentario(form),
    onSuccess: () => handleComentarioMutationSuccess("Comentário adicionado!"),
    onError: handleComentarioMutationError,
  });

  const updateComentarioMutation = useMutation({
    mutationFn: ({
      comentarioId,
      conteudo,
    }: {
      comentarioId: number;
      conteudo: string;
    }) => atualizarComentario(comentarioId, { conteudo }),
    onSuccess: () => handleComentarioMutationSuccess("Comentário editado."),
    onError: handleComentarioMutationError,
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (comentarioId: number) => excluirComentario(comentarioId),
    onSuccess: () => handleComentarioMutationSuccess("Comentário removido."),
    onError: handleComentarioMutationError,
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
      isPlaceholderData: tarefasQuery.isPlaceholderData,
      refetch: tarefasQuery.refetch,
    },
    tarefasInfinite: {
      data: tarefasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: tarefasInfiniteQuery.fetchNextPage,
      hasNextPage: tarefasInfiniteQuery.hasNextPage,
      isFetchingNextPage: tarefasInfiniteQuery.isFetchingNextPage,
      isPending: tarefasInfiniteQuery.isPending,
    },
    comentarios: {
      data: comentariosQuery.data,
      error: comentariosQuery.error,
      isError: comentariosQuery.isError,
      isPending: comentariosQuery.isPending,
      refetch: comentariosQuery.refetch,
    },
    etapasInfinite: {
      data: etapasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: etapasInfiniteQuery.fetchNextPage,
      hasNextPage: etapasInfiniteQuery.hasNextPage,
      isFetchingNextPage: etapasInfiniteQuery.isFetchingNextPage,
      isPending: etapasInfiniteQuery.isPending,
    },
    statusListInfinite: {
      data: statusListInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: statusListInfiniteQuery.fetchNextPage,
      hasNextPage: statusListInfiniteQuery.hasNextPage,
      isFetchingNextPage: statusListInfiniteQuery.isFetchingNextPage,
      isPending: statusListInfiniteQuery.isPending,
    },
    usuariosInfinite: {
      data: usuariosInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: usuariosInfiniteQuery.fetchNextPage,
      hasNextPage: usuariosInfiniteQuery.hasNextPage,
      isFetchingNextPage: usuariosInfiniteQuery.isFetchingNextPage,
      isPending: usuariosInfiniteQuery.isPending,
    },
    createTarefaMutation,
    updateTarefaMutation,
    deleteTarefaMutation,
    createComentarioMutation,
    updateComentarioMutation,
    deleteComentarioMutation,
  };
};
