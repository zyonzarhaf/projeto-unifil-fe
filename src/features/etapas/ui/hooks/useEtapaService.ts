import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import type { EtapaCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  etapa?: QueryConfig;
  etapas?: QueryConfig;
};

const useEtapaService = ({
  id = undefined,
  etapa = { enabled: false },
  etapas = { enabled: false },
}: Options = {}) => {
  const etapaService = useService("etapaService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const etapaQuery = useQuery({
    queryKey: ["etapa", id],
    queryFn: () => etapaService.getEtapaById(Number(id)),
    enabled: etapa.enabled && !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", etapas.params],
    queryFn: () => etapaService.findEtapas(etapas.params),
    enabled: etapas.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Etapas", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["etapas"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Etapas", message: error.message, color: "red" });
  };

  const createEtapaMutation = useMutation({
    mutationFn: (dto: EtapaCreationDto) => etapaService.createEtapa(dto),
    onSuccess: () => handleSuccess("Etapa criada com sucesso!", true),
    onError: handleError,
  });

  const updateEtapaMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<EtapaCreationDto> }) =>
      etapaService.updateEtapaById(Number(id), payload),
    onSuccess: () => handleSuccess("Etapa atualizada com sucesso!", true),
    onError: handleError,
  });

  const deleteEtapaMutation = useMutation({
    mutationFn: (id: number) => etapaService.deleteEtapaById(id),
    onSuccess: () => handleSuccess("Etapa removida com sucesso!"),
    onError: handleError,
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
    },
    createEtapaMutation,
    updateEtapaMutation,
    deleteEtapaMutation,
  };
};

export default useEtapaService;
