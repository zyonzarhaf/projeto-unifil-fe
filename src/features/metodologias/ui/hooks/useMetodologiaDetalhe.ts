import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useService } from "@/ui/context";

const useMetodologiaDetalhe = (id: string) => {
  const metodologiaService = useService("metodologiaService");
  const etapaService = useService("etapaService");
  const queryClient = useQueryClient();

  const metodologiaQuery = useQuery({
    queryKey: ["metodologia", id],
    queryFn: () => metodologiaService.getMetodologiaById(Number(id)),
    enabled: !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", { "filter[metodologia_id]": id }],
    queryFn: () => etapaService.findEtapas({ "filter[metodologia_id]": id }),
    enabled: !!id,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["etapas"] });
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Etapas", message: error.message, color: "red" });
  };

  const deleteEtapaMutation = useMutation({
    mutationFn: (etapaId: number) => etapaService.deleteEtapaById(etapaId),
    onSuccess: () => {
      notifications.show({ title: "Etapas", message: "Etapa removida com sucesso!", color: "green" });
      invalidate();
    },
    onError: handleError,
  });

  const saveOrderMutation = useMutation({
    mutationFn: async (orderedEtapas: { id: number; ordem: number }[]) => {
      await Promise.all(
        orderedEtapas.map((e) => etapaService.updateEtapaById(e.id, { ordem: e.ordem }))
      );
    },
    onSuccess: () => {
      notifications.show({ title: "Etapas", message: "Ordem salva com sucesso!", color: "green" });
      invalidate();
    },
    onError: handleError,
  });

  return {
    metodologia: metodologiaQuery,
    etapas: etapasQuery,
    deleteEtapaMutation,
    saveOrderMutation,
  };
};

export default useMetodologiaDetalhe;
