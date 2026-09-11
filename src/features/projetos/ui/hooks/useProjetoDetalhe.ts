import { useQuery } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

const useProjetoDetalhe = (id: string) => {
  const projetoRepository = useDIContainer("projetoRepository");
  const tarefaRepository = useDIContainer("tarefaRepository");
  const etapaRepository = useDIContainer("etapaRepository");

  const projetoQuery = useQuery({
    queryKey: ["projeto", id],
    queryFn: () => projetoRepository.getProjetoById(Number(id)),
    enabled: !!id,
  });

  const tarefasQuery = useQuery({
    queryKey: ["tarefas", { projeto_id: id }],
    queryFn: () => tarefaRepository.findTarefas({ "filter[projeto_id]": id }),
    enabled: !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ["etapas", { projeto_id: id }],
    queryFn: () => etapaRepository.findEtapas({ "filter[projeto_id]": id }),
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
