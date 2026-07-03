import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import type { StatusCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  status?: QueryConfig;
  statusList?: QueryConfig;
};

const useStatusService = ({
  id = undefined,
  status = { enabled: false },
  statusList = { enabled: false },
}: Options = {}) => {
  const statusService = useService("statusService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const statusQuery = useQuery({
    queryKey: ["status", id],
    queryFn: () => statusService.getStatusById(Number(id)),
    enabled: status.enabled && !!id,
  });

  const statusListQuery = useQuery({
    queryKey: ["status", statusList.params],
    queryFn: () => statusService.findStatus(statusList.params),
    enabled: statusList.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Status", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["status"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Status", message: error.message, color: "red" });
  };

  const createStatusMutation = useMutation({
    mutationFn: (dto: StatusCreationDto) => statusService.createStatus(dto),
    onSuccess: () => handleSuccess("Status criado com sucesso!", true),
    onError: handleError,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<StatusCreationDto> }) =>
      statusService.updateStatusById(Number(id), payload),
    onSuccess: () => handleSuccess("Status atualizado com sucesso!", true),
    onError: handleError,
  });

  const deleteStatusMutation = useMutation({
    mutationFn: (id: number) => statusService.deleteStatusById(id),
    onSuccess: () => handleSuccess("Status removido com sucesso!"),
    onError: handleError,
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
    },
    createStatusMutation,
    updateStatusMutation,
    deleteStatusMutation,
  };
};

export default useStatusService;
