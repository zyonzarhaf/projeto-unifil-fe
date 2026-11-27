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
  StatusConsultaInputDto,
  StatusInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  status?: QueryConfig;
  statusList?: ConsultaQueryConfig<StatusConsultaInputDto>;
  statusListInfinite?: ConsultaQueryConfig<StatusConsultaInputDto>;
};

export const useStatus = ({
  id = undefined,
  status = { enabled: false },
  statusList = { enabled: false, consulta: {} },
  statusListInfinite = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const atualizarStatus = appDependenciesContainer.resolve("atualizarStatus");
  const criarStatus = appDependenciesContainer.resolve("criarStatus");
  const excluirStatus = appDependenciesContainer.resolve("excluirStatus");
  const listarStatus = appDependenciesContainer.resolve("listarStatus");
  const obterStatus = appDependenciesContainer.resolve("obterStatus");
  const queryClient = useQueryClient();

  const statusQuery = useQuery({
    queryKey: queryKeys.detalhe("status", id),
    queryFn: () => obterStatus(Number(id)),
    enabled: status.enabled && !!id,
  });

  const statusListQuery = useQuery({
    queryKey: queryKeys.lista("status", statusList.consulta),
    queryFn: () => listarStatus(statusList.consulta),
    enabled: statusList.enabled,
    placeholderData: keepPreviousData,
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
    notifications.show({ title: "Status", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("status") });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Status",
      message: error.message,
      color: "red",
    });
  };

  const createStatusMutation = useMutation({
    mutationFn: (form: StatusInputDto) => criarStatus(form),
    onSuccess: () => handleMutationSuccess("Status criado com sucesso!"),
    onError: handleMutationError,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: StatusInputDto }) =>
      atualizarStatus(Number(id), form),
    onSuccess: () => handleMutationSuccess("Status atualizado com sucesso!"),
    onError: handleMutationError,
  });

  const deleteStatusMutation = useMutation({
    mutationFn: (id: number) => excluirStatus(id),
    onSuccess: () => handleMutationSuccess("Status removido com sucesso!"),
    onError: handleMutationError,
  });

  return {
    status: {
      data: statusQuery.data,
      error: statusQuery.error,
      isError: statusQuery.isError,
      isPending: statusQuery.isPending,
    },
    statusList: {
      data: statusListQuery.data,
      error: statusListQuery.error,
      isError: statusListQuery.isError,
      isPending: statusListQuery.isPending,
      isPlaceholderData: statusListQuery.isPlaceholderData,
      refetch: statusListQuery.refetch,
    },
    statusListInfinite: {
      data: statusListInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: statusListInfiniteQuery.fetchNextPage,
      hasNextPage: statusListInfiniteQuery.hasNextPage,
      isFetchingNextPage: statusListInfiniteQuery.isFetchingNextPage,
      isPending: statusListInfiniteQuery.isPending,
    },
    createStatusMutation,
    updateStatusMutation,
    deleteStatusMutation,
  };
};
