import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { StatusCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  status?: QueryConfig;
  statusList?: QueryConfig;
  statusListInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useStatus = ({
  id = undefined,
  status = { enabled: false },
  statusList = { enabled: false, params: {} },
  statusListInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const statusRepository = useDIContainer("statusRepository");
  const queryClient = useQueryClient();

  const statusQuery = useQuery({
    queryKey: ["status", id],
    queryFn: () => statusRepository.getStatusById(Number(id)),
    enabled: status.enabled && !!id,
  });

  const statusListQuery = useQuery({
    queryKey: ["status", statusList.params],
    queryFn: () => statusRepository.findStatus(statusList.params),
    enabled: statusList.enabled,
  });

  const statusListInfiniteQuery = useInfiniteQuery({
    queryKey: ["status", "infinite", statusListInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      statusRepository.findStatus({ ...statusListInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: statusListInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Status", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["status"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Status", message: error.message, color: "red" });
  };

  const createStatusMutation = useMutation({
    mutationFn: (dto: StatusCreationDto) => statusRepository.createStatus(dto),
    onSuccess: () =>
      handleMutationSuccess("Status criado com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<StatusCreationDto> }) =>
      statusRepository.updateStatusById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Status atualizado com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteStatusMutation = useMutation({
    mutationFn: (id: number) => statusRepository.deleteStatusById(id),
    onSuccess: () =>
      handleMutationSuccess("Status removido com sucesso!", onDeleteSuccess),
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

export default useStatus;
