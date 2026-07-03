import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import type { PapelCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  papel?: QueryConfig;
  papeis?: QueryConfig;
};

const usePapelService = ({
  id = undefined,
  papel = { enabled: false },
  papeis = { enabled: false },
}: Options = {}) => {
  const papelService = useService("papelService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const papelQuery = useQuery({
    queryKey: ["papel", id],
    queryFn: () => papelService.getPapelById(Number(id)),
    enabled: papel.enabled && !!id,
  });

  const papeisQuery = useQuery({
    queryKey: ["papeis", papeis.params],
    queryFn: () => papelService.findPapeis(papeis.params),
    enabled: papeis.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Papéis", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["papeis"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Papéis", message: error.message, color: "red" });
  };

  const createPapelMutation = useMutation({
    mutationFn: (dto: PapelCreationDto) => papelService.createPapel(dto),
    onSuccess: () => handleSuccess("Papel criado com sucesso!", true),
    onError: handleError,
  });

  const updatePapelMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<PapelCreationDto> }) =>
      papelService.updatePapelById(Number(id), payload),
    onSuccess: () => handleSuccess("Papel atualizado com sucesso!", true),
    onError: handleError,
  });

  const deletePapelMutation = useMutation({
    mutationFn: (id: number) => papelService.deletePapelById(id),
    onSuccess: () => handleSuccess("Papel removido com sucesso!"),
    onError: handleError,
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
    },
    createPapelMutation,
    updatePapelMutation,
    deletePapelMutation,
  };
};

export default usePapelService;
