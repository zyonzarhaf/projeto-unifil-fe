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
  EtapaConsultaInputDto,
  EtapaInputDto,
  EtapaOrdemInputDto,
  MetodologiaConsultaInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  etapa?: QueryConfig;
  etapas?: ConsultaQueryConfig<EtapaConsultaInputDto>;
  etapasInfinite?: ConsultaQueryConfig<EtapaConsultaInputDto>;
  metodologiasInfinite?: ConsultaQueryConfig<MetodologiaConsultaInputDto>;
};

export const useEtapa = ({
  id = undefined,
  etapa = { enabled: false },
  etapas = { enabled: false, consulta: {} },
  etapasInfinite = { enabled: false, consulta: {} },
  metodologiasInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarEtapa = appDependenciesContainer.resolve("atualizarEtapa");
  const criarEtapa = appDependenciesContainer.resolve("criarEtapa");
  const excluirEtapa = appDependenciesContainer.resolve("excluirEtapa");
  const listarEtapas = appDependenciesContainer.resolve("listarEtapas");
  const listarMetodologias =
    appDependenciesContainer.resolve("listarMetodologias");
  const obterEtapa = appDependenciesContainer.resolve("obterEtapa");
  const reordenarEtapas = appDependenciesContainer.resolve("reordenarEtapas");
  const queryClient = useQueryClient();

  const etapaQuery = useQuery({
    queryKey: queryKeys.detalhe("etapa", id),
    queryFn: () => obterEtapa(Number(id)),
    enabled: etapa.enabled && !!id,
  });

  const etapasQuery = useQuery({
    queryKey: queryKeys.lista("etapa", etapas.consulta),
    queryFn: () => listarEtapas(etapas.consulta),
    enabled: etapas.enabled,
    placeholderData: keepPreviousData,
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

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Etapas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("etapa") });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes("etapa") });
    // A listagem de metodologias mostra as etapas de cada uma
    queryClient.invalidateQueries({
      queryKey: queryKeys.listas("metodologia"),
    });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Etapas",
      message: error.message,
      color: "red",
    });
  };

  const createEtapaMutation = useMutation({
    mutationFn: (form: EtapaInputDto) => criarEtapa(form),
    onSuccess: () => handleMutationSuccess("Etapa criada com sucesso!"),
    onError: handleMutationError,
  });

  const updateEtapaMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: EtapaInputDto }) =>
      atualizarEtapa(Number(id), form),
    onSuccess: () => handleMutationSuccess("Etapa atualizada com sucesso!"),
    onError: handleMutationError,
  });

  const deleteEtapaMutation = useMutation({
    mutationFn: (id: number) => excluirEtapa(id),
    onSuccess: () => handleMutationSuccess("Etapa removida com sucesso!"),
    onError: handleMutationError,
  });

  // Rascunhos do cadastro, gravados em sequência com um aviso só. aoCriar
  // avisa cada etapa gravada: se uma falhar, a página tira as anteriores da
  // lista para não duplicá-las ao tentar de novo
  const createEtapasMutation = useMutation({
    mutationFn: async ({
      etapas,
      aoCriar,
    }: {
      etapas: { chave: string; dados: EtapaInputDto }[];
      aoCriar: (chave: string) => void;
    }) => {
      for (const { chave, dados } of etapas) {
        await criarEtapa(dados);
        aoCriar(chave);
      }

      return etapas.length;
    },
    onSuccess: (quantidade) =>
      handleMutationSuccess(
        quantidade === 1
          ? "Etapa criada com sucesso!"
          : `${quantidade} etapas criadas com sucesso!`
      ),
    onError: (error: Error) => {
      // As etapas gravadas antes da falha já existem
      queryClient.invalidateQueries({ queryKey: queryKeys.listas("etapa") });
      handleMutationError(error);
    },
  });

  // Complementa a gravação da etapa, que já avisa o usuário: só invalida
  const reorderEtapasMutation = useMutation({
    mutationFn: (ordens: EtapaOrdemInputDto[]) => reordenarEtapas(ordens),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.listas("etapa") });
      queryClient.invalidateQueries({
        queryKey: queryKeys.listas("metodologia"),
      });
    },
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
      isFetching: etapasQuery.isFetching,
      isPlaceholderData: etapasQuery.isPlaceholderData,
      refetch: etapasQuery.refetch,
    },
    etapasInfinite: {
      data: etapasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: etapasInfiniteQuery.fetchNextPage,
      hasNextPage: etapasInfiniteQuery.hasNextPage,
      isFetchingNextPage: etapasInfiniteQuery.isFetchingNextPage,
      isPending: etapasInfiniteQuery.isPending,
    },
    metodologiasInfinite: {
      data: metodologiasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: metodologiasInfiniteQuery.fetchNextPage,
      hasNextPage: metodologiasInfiniteQuery.hasNextPage,
      isFetchingNextPage: metodologiasInfiniteQuery.isFetchingNextPage,
      isPending: metodologiasInfiniteQuery.isPending,
    },
    createEtapaMutation,
    updateEtapaMutation,
    deleteEtapaMutation,
    createEtapasMutation,
    reorderEtapasMutation,
  };
};
