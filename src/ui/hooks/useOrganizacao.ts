import { notifications } from "@mantine/notifications";
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getNextPageParam, queryKeys } from "@/config/reactQuery";
import type {
  OrganizacaoConsultaInputDto,
  OrganizacaoInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  organizacao?: QueryConfig;
  organizacoes?: ConsultaQueryConfig<OrganizacaoConsultaInputDto>;
  organizacoesInfinite?: ConsultaQueryConfig<OrganizacaoConsultaInputDto>;
};

export const useOrganizacao = ({
  id = undefined,
  organizacao = { enabled: false },
  organizacoes = { enabled: false, consulta: {} },
  organizacoesInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarOrganizacao = appDependenciesContainer.resolve(
    "atualizarOrganizacao"
  );
  const criarOrganizacao = appDependenciesContainer.resolve("criarOrganizacao");
  const excluirOrganizacao =
    appDependenciesContainer.resolve("excluirOrganizacao");
  const listarOrganizacoes =
    appDependenciesContainer.resolve("listarOrganizacoes");
  const obterOrganizacao = appDependenciesContainer.resolve("obterOrganizacao");
  const queryClient = useQueryClient();

  const organizacaoQuery = useQuery({
    queryKey: queryKeys.detalhe("organizacao", id),
    queryFn: () => obterOrganizacao(Number(id)),
    enabled: organizacao.enabled && !!id,
  });

  const organizacoesQuery = useQuery({
    queryKey: queryKeys.lista("organizacao", organizacoes.consulta),
    queryFn: () => listarOrganizacoes(organizacoes.consulta),
    enabled: organizacoes.enabled,
    placeholderData: keepPreviousData,
  });

  const organizacoesInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("organizacao", organizacoesInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarOrganizacoes({
        ...organizacoesInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: organizacoesInfinite.enabled,
  });

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Organizações", message, color: "green" });
    queryClient.invalidateQueries({
      queryKey: queryKeys.listas("organizacao"),
    });
    queryClient.invalidateQueries({
      queryKey: queryKeys.detalhes("organizacao"),
    });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Organizações",
      message: error.message,
      color: "red",
    });
  };

  const createOrganizacaoMutation = useMutation({
    mutationFn: (form: OrganizacaoInputDto) => criarOrganizacao(form),
    onSuccess: () =>
      handleMutationSuccess("Organização cadastrada com sucesso!"),
    onError: handleMutationError,
  });

  const updateOrganizacaoMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: OrganizacaoInputDto }) =>
      atualizarOrganizacao(Number(id), form),
    onSuccess: () =>
      handleMutationSuccess("Organização atualizada com sucesso!"),
    onError: handleMutationError,
  });

  const deleteOrganizacaoMutation = useMutation({
    mutationFn: (id: number) => excluirOrganizacao(id),
    onSuccess: () => handleMutationSuccess("Organização removida com sucesso!"),
    onError: handleMutationError,
  });

  return {
    organizacao: {
      data: organizacaoQuery.data,
      error: organizacaoQuery.error,
      isError: organizacaoQuery.isError,
      isPending: organizacaoQuery.isPending,
    },
    organizacoes: {
      data: organizacoesQuery.data,
      error: organizacoesQuery.error,
      isError: organizacoesQuery.isError,
      isPending: organizacoesQuery.isPending,
      isPlaceholderData: organizacoesQuery.isPlaceholderData,
      refetch: organizacoesQuery.refetch,
    },
    organizacoesInfinite: {
      data: organizacoesInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: organizacoesInfiniteQuery.fetchNextPage,
      hasNextPage: organizacoesInfiniteQuery.hasNextPage,
      isFetchingNextPage: organizacoesInfiniteQuery.isFetchingNextPage,
      isPending: organizacoesInfiniteQuery.isPending,
    },
    createOrganizacaoMutation,
    updateOrganizacaoMutation,
    deleteOrganizacaoMutation,
  };
};
