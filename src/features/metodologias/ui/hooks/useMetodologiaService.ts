import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import type { MetodologiaCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  metodologia?: QueryConfig;
  metodologias?: QueryConfig;
};

const useMetodologiaService = ({
  id = undefined,
  metodologia = { enabled: false },
  metodologias = { enabled: false },
}: Options = {}) => {
  const metodologiaService = useService("metodologiaService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const metodologiaQuery = useQuery({
    queryKey: ["metodologia", id],
    queryFn: () => metodologiaService.getMetodologiaById(Number(id)),
    enabled: metodologia.enabled && !!id,
  });

  const metodologiasQuery = useQuery({
    queryKey: ["metodologias", metodologias.params],
    queryFn: () => metodologiaService.findMetodologias(metodologias.params),
    enabled: metodologias.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Metodologias", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["metodologias"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Metodologias", message: error.message, color: "red" });
  };

  const createMetodologiaMutation = useMutation({
    mutationFn: (dto: MetodologiaCreationDto) => metodologiaService.createMetodologia(dto),
    onSuccess: () => handleSuccess("Metodologia criada com sucesso!", true),
    onError: handleError,
  });

  const updateMetodologiaMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<MetodologiaCreationDto> }) =>
      metodologiaService.updateMetodologiaById(Number(id), payload),
    onSuccess: () => handleSuccess("Metodologia atualizada com sucesso!", true),
    onError: handleError,
  });

  const deleteMetodologiaMutation = useMutation({
    mutationFn: (id: number) => metodologiaService.deleteMetodologiaById(id),
    onSuccess: () => handleSuccess("Metodologia removida com sucesso!"),
    onError: handleError,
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
    },
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
  };
};

export default useMetodologiaService;
