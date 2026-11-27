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
  MetodologiaConsultaInputDto,
  ProjetoConsultaInputDto,
  ProjetoInputDto,
  StatusConsultaInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  projeto?: QueryConfig;
  projetos?: ConsultaQueryConfig<ProjetoConsultaInputDto>;
  metodologiasInfinite?: ConsultaQueryConfig<MetodologiaConsultaInputDto>;
  statusListInfinite?: ConsultaQueryConfig<StatusConsultaInputDto>;
};

export const useProjeto = ({
  id = undefined,
  projeto = { enabled: false },
  projetos = { enabled: false, consulta: {} },
  metodologiasInfinite = { enabled: false, consulta: {} },
  statusListInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarProjeto = appDependenciesContainer.resolve("atualizarProjeto");
  const criarProjeto = appDependenciesContainer.resolve("criarProjeto");
  const excluirProjeto = appDependenciesContainer.resolve("excluirProjeto");
  const listarMetodologias =
    appDependenciesContainer.resolve("listarMetodologias");
  const listarProjetos = appDependenciesContainer.resolve("listarProjetos");
  const listarStatus = appDependenciesContainer.resolve("listarStatus");
  const obterProjeto = appDependenciesContainer.resolve("obterProjeto");
  const queryClient = useQueryClient();

  const projetoQuery = useQuery({
    queryKey: queryKeys.detalhe("projeto", id),
    queryFn: () => obterProjeto(Number(id)),
    enabled: projeto.enabled && !!id,
  });

  const projetosQuery = useQuery({
    queryKey: queryKeys.lista("projeto", projetos.consulta),
    queryFn: () => listarProjetos(projetos.consulta),
    enabled: projetos.enabled,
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

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Projetos", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("projeto") });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes("projeto") });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Projetos",
      message: error.message,
      color: "red",
    });
  };

  const createProjetoMutation = useMutation({
    mutationFn: (form: ProjetoInputDto) => criarProjeto(form),
    onSuccess: () => handleMutationSuccess("Projeto criado com sucesso!"),
    onError: handleMutationError,
  });

  const updateProjetoMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: ProjetoInputDto }) =>
      atualizarProjeto(Number(id), form),
    onSuccess: () => handleMutationSuccess("Projeto atualizado com sucesso!"),
    onError: handleMutationError,
  });

  const deleteProjetoMutation = useMutation({
    mutationFn: (id: number) => excluirProjeto(id),
    onSuccess: () => handleMutationSuccess("Projeto removido com sucesso!"),
    onError: handleMutationError,
  });

  return {
    projeto: {
      data: projetoQuery.data,
      error: projetoQuery.error,
      isError: projetoQuery.isError,
      isPending: projetoQuery.isPending,
    },
    projetos: {
      data: projetosQuery.data,
      error: projetosQuery.error,
      isError: projetosQuery.isError,
      isPending: projetosQuery.isPending,
      isPlaceholderData: projetosQuery.isPlaceholderData,
      refetch: projetosQuery.refetch,
    },
    metodologiasInfinite: {
      data: metodologiasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: metodologiasInfiniteQuery.fetchNextPage,
      hasNextPage: metodologiasInfiniteQuery.hasNextPage,
      isFetchingNextPage: metodologiasInfiniteQuery.isFetchingNextPage,
      isPending: metodologiasInfiniteQuery.isPending,
    },
    statusListInfinite: {
      data: statusListInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: statusListInfiniteQuery.fetchNextPage,
      hasNextPage: statusListInfiniteQuery.hasNextPage,
      isFetchingNextPage: statusListInfiniteQuery.isFetchingNextPage,
      isPending: statusListInfiniteQuery.isPending,
    },
    createProjetoMutation,
    updateProjetoMutation,
    deleteProjetoMutation,
  };
};
