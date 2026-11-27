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
  MetodologiaConsultaInputDto,
  MetodologiaInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  metodologia?: QueryConfig;
  metodologias?: ConsultaQueryConfig<MetodologiaConsultaInputDto>;
  metodologiasInfinite?: ConsultaQueryConfig<MetodologiaConsultaInputDto>;
  etapas?: ConsultaQueryConfig<EtapaConsultaInputDto>;
};

export const useMetodologia = ({
  id = undefined,
  metodologia = { enabled: false },
  metodologias = { enabled: false, consulta: {} },
  metodologiasInfinite = { enabled: false, consulta: {} },
  etapas = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarMetodologia = appDependenciesContainer.resolve(
    "atualizarMetodologia"
  );
  const criarMetodologia = appDependenciesContainer.resolve("criarMetodologia");
  const excluirMetodologia =
    appDependenciesContainer.resolve("excluirMetodologia");
  const listarEtapas = appDependenciesContainer.resolve("listarEtapas");
  const listarMetodologias =
    appDependenciesContainer.resolve("listarMetodologias");
  const obterMetodologia = appDependenciesContainer.resolve("obterMetodologia");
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

  const etapasQuery = useQuery({
    queryKey: queryKeys.lista("etapa", etapas.consulta),
    queryFn: () => listarEtapas(etapas.consulta),
    enabled: etapas.enabled,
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
    etapas: {
      data: etapasQuery.data,
      error: etapasQuery.error,
      isError: etapasQuery.isError,
      isPending: etapasQuery.isPending,
      refetch: etapasQuery.refetch,
    },
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
  };
};
