import { useQuery } from "@tanstack/react-query";

import { useService } from "@/ui/context";

const useProjetoDetalhe = (id: string) => {
  const projetoService = useService("projetoService");
  const tarefaService = useService("tarefaService");
  const etapaService = useService("etapaService");

  const projetoQuery = useQuery({
    queryKey: ["projeto", id],
    queryFn: () => projetoService.getProjetoById(Number(id)),
    enabled: !!id,
  });

  const tarefasQuery = useQuery({
    queryKey: ["tarefas", { projeto_id: id }],
    queryFn: () => tarefaService.findTarefas({ "filter[projeto_id]": id }),
    enabled: !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", { projeto_id: id }],
    queryFn: () => etapaService.findEtapas({ "filter[projeto_id]": id }),
    enabled: !!id,
  });

  return {
    projetoQuery,
    projeto: projetoQuery.data?.items[0],
    tarefas: tarefasQuery.data?.items ?? [],
    etapas: etapasQuery.data?.items ?? [],
  };
};

export default useProjetoDetalhe;
