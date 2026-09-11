import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

const useMetodologiaDetalhe = (id: string) => {
  const metodologiaRepository = useDIContainer("metodologiaRepository");
  const etapaRepository = useDIContainer("etapaRepository");
  const queryClient = useQueryClient();

  const metodologiaQuery = useQuery({
    queryKey: ["metodologia", id],
    queryFn: () => metodologiaRepository.getMetodologiaById(Number(id)),
    enabled: !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", { "filter[metodologia_id]": id }],
    queryFn: () => etapaRepository.findEtapas({ "filter[metodologia_id]": id }),
    enabled: !!id,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["etapas"] });
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Etapas", message: error.message, color: "red" });
  };

  const deleteEtapaMutation = useMutation({
    mutationFn: (etapaId: number) => etapaRepository.deleteEtapaById(etapaId),
    onSuccess: () => {
      notifications.show({ title: "Etapas", message: "Etapa removida com sucesso!", color: "green" });
      invalidate();
    },
    onError: handleError,
  });

  const saveOrderMutation = useMutation({
    mutationFn: async (orderedEtapas: { id: number; ordem: number }[]) => {
      await Promise.all(
        orderedEtapas.map((e) => etapaRepository.updateEtapaById(e.id, { ordem: e.ordem }))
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
