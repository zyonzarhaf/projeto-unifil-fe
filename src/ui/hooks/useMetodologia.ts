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
  EtapaConsulta,
  EtapaOrdemInputDto,
  MetodologiaConsulta,
  MetodologiaInputDto,
  TarefaConsulta,
} from "@/core/application-services/types";
import type { CanvasState } from "@/core/domain-model/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  metodologia?: QueryConfig;
  metodologias?: ConsultaQueryConfig<MetodologiaConsulta>;
  metodologiasInfinite?: ConsultaQueryConfig<MetodologiaConsulta>;
  canvas?: QueryConfig;
  etapas?: ConsultaQueryConfig<EtapaConsulta>;
  etapasInfinite?: ConsultaQueryConfig<EtapaConsulta>;
  tarefas?: ConsultaQueryConfig<TarefaConsulta>;
  tarefasInfinite?: ConsultaQueryConfig<TarefaConsulta>;
};

export const useMetodologia = ({
  id = undefined,
  metodologia = { enabled: false },
  metodologias = { enabled: false, consulta: {} },
  metodologiasInfinite = { enabled: false, consulta: {} },
  canvas = { enabled: false },
  etapas = { enabled: false, consulta: {} },
  etapasInfinite = { enabled: false, consulta: {} },
  tarefas = { enabled: false, consulta: {} },
  tarefasInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const reordenarEtapas = appDependenciesContainer.resolve("reordenarEtapas");
  const atualizarMetodologia = appDependenciesContainer.resolve(
    "atualizarMetodologia"
  );
  const criarMetodologia = appDependenciesContainer.resolve("criarMetodologia");
  const excluirEtapa = appDependenciesContainer.resolve("excluirEtapa");
  const excluirMetodologia =
    appDependenciesContainer.resolve("excluirMetodologia");
  const listarEtapas = appDependenciesContainer.resolve("listarEtapas");
  const listarMetodologias =
    appDependenciesContainer.resolve("listarMetodologias");
  const listarTarefas = appDependenciesContainer.resolve("listarTarefas");
  const obterMetodologia = appDependenciesContainer.resolve("obterMetodologia");
  const canvasRepository = appDependenciesContainer.resolve("canvasRepository");
  const queryClient = useQueryClient();

  const metodologiaQuery = useQuery({
    queryKey: queryKeys.detalhe("metodologia", id),
    queryFn: () => obterMetodologia(Number(id)),
    enabled: metodologia.enabled && !!id,
  });

  const metodologiasQuery = useQuery({
    queryKey: queryKeys.lista("metodologia", metodologias.consulta),
    queryFn: () => listarMetodologias(metodologias.consulta),
    enabled: metodologias.enabled,
    placeholderData: keepPreviousData,
  });

  const metodologiasInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("metodologia", metodologiasInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarMetodologias({
        ...metodologiasInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: metodologiasInfinite.enabled,
  });

  const canvasQuery = useQuery({
    queryKey: queryKeys.canvas(id),
    queryFn: () => canvasRepository.getCanvas(Number(id)),
    enabled: canvas.enabled && !!id,
  });

  const etapasQuery = useQuery({
    queryKey: queryKeys.lista("etapa", etapas.consulta),
    queryFn: () => listarEtapas(etapas.consulta),
    enabled: etapas.enabled,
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

  const tarefasQuery = useQuery({
    queryKey: queryKeys.lista("tarefa", tarefas.consulta),
    queryFn: () => listarTarefas(tarefas.consulta),
    enabled: tarefas.enabled,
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

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Metodologias", message, color: "green" });
    queryClient.invalidateQueries({
      queryKey: queryKeys.listas("metodologia"),
    });
    queryClient.invalidateQueries({
      queryKey: queryKeys.detalhes("metodologia"),
    });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Metodologias",
      message: error.message,
      color: "red",
    });
  };

  const handleEtapaMutationSuccess = (message: string) => {
    notifications.show({ title: "Etapas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("etapa") });
  };

  const handleEtapaMutationError = (error: Error) => {
    notifications.show({
      title: "Etapas",
      message: error.message,
      color: "red",
    });
  };

  const createMetodologiaMutation = useMutation({
    mutationFn: (form: MetodologiaInputDto) => criarMetodologia(form),
    onSuccess: () => handleMutationSuccess("Metodologia criada com sucesso!"),
    onError: handleMutationError,
  });

  const updateMetodologiaMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: MetodologiaInputDto }) =>
      atualizarMetodologia(Number(id), form),
    onSuccess: () =>
      handleMutationSuccess("Metodologia atualizada com sucesso!"),
    onError: handleMutationError,
  });

  const deleteMetodologiaMutation = useMutation({
    mutationFn: (id: number) => excluirMetodologia(id),
    onSuccess: () => handleMutationSuccess("Metodologia removida com sucesso!"),
    onError: handleMutationError,
  });

  const saveCanvasMutation = useMutation({
    mutationFn: (state: CanvasState) =>
      canvasRepository.saveCanvas(Number(id), state),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.canvas(id) }),
  });

  const deleteEtapaMutation = useMutation({
    mutationFn: (etapaId: number) => excluirEtapa(etapaId),
    onSuccess: () => handleEtapaMutationSuccess("Etapa removida com sucesso!"),
    onError: handleEtapaMutationError,
  });

  const saveEtapasOrderMutation = useMutation({
    mutationFn: (orderedEtapas: EtapaOrdemInputDto[]) =>
      reordenarEtapas(orderedEtapas),
    onSuccess: () => handleEtapaMutationSuccess("Ordem salva com sucesso!"),
    onError: handleEtapaMutationError,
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
      isPlaceholderData: metodologiasQuery.isPlaceholderData,
      refetch: metodologiasQuery.refetch,
    },
    metodologiasInfinite: {
      data: metodologiasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: metodologiasInfiniteQuery.fetchNextPage,
      hasNextPage: metodologiasInfiniteQuery.hasNextPage,
      isFetchingNextPage: metodologiasInfiniteQuery.isFetchingNextPage,
      isPending: metodologiasInfiniteQuery.isPending,
    },
    canvas: {
      data: canvasQuery.data,
      error: canvasQuery.error,
      isError: canvasQuery.isError,
      isPending: canvasQuery.isPending,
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
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
    saveCanvasMutation,
    deleteEtapaMutation,
    saveEtapasOrderMutation,
  };
};
