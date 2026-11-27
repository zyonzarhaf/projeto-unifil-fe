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
  PapelConsultaInputDto,
  PapelInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  papel?: QueryConfig;
  papeis?: ConsultaQueryConfig<PapelConsultaInputDto>;
  papeisInfinite?: ConsultaQueryConfig<PapelConsultaInputDto>;
};

export const usePapel = ({
  id = undefined,
  papel = { enabled: false },
  papeis = { enabled: false, consulta: {} },
  papeisInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarPapel = appDependenciesContainer.resolve("atualizarPapel");
  const criarPapel = appDependenciesContainer.resolve("criarPapel");
  const excluirPapel = appDependenciesContainer.resolve("excluirPapel");
  const listarPapeis = appDependenciesContainer.resolve("listarPapeis");
  const obterPapel = appDependenciesContainer.resolve("obterPapel");
  const queryClient = useQueryClient();

  const papelQuery = useQuery({
    queryKey: queryKeys.detalhe("papel", id),
    queryFn: () => obterPapel(Number(id)),
    enabled: papel.enabled && !!id,
  });

  const papeisQuery = useQuery({
    queryKey: queryKeys.lista("papel", papeis.consulta),
    queryFn: () => listarPapeis(papeis.consulta),
    enabled: papeis.enabled,
    placeholderData: keepPreviousData,
  });

  const papeisInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("papel", papeisInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarPapeis({
        ...papeisInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: papeisInfinite.enabled,
  });

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Papéis", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("papel") });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes("papel") });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Papéis",
      message: error.message,
      color: "red",
    });
  };

  const createPapelMutation = useMutation({
    mutationFn: (form: PapelInputDto) => criarPapel(form),
    onSuccess: () => handleMutationSuccess("Papel criado com sucesso!"),
    onError: handleMutationError,
  });

  const updatePapelMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: PapelInputDto }) =>
      atualizarPapel(Number(id), form),
    onSuccess: () => handleMutationSuccess("Papel atualizado com sucesso!"),
    onError: handleMutationError,
  });

  const deletePapelMutation = useMutation({
    mutationFn: (id: number) => excluirPapel(id),
    onSuccess: () => handleMutationSuccess("Papel removido com sucesso!"),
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
      isPlaceholderData: papeisQuery.isPlaceholderData,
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
