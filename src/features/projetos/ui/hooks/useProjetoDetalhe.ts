import { useQuery } from "@tanstack/react-query";

import { useService } from "@/ui/context";

const useProjetoDetalhe = (id: string) => {
  const projetoService = useService("projetoService");

  const projetoQuery = useQuery({
    queryKey: ["projeto", id],
    queryFn: () => projetoService.getProjetoById(Number(id)),
    enabled: !!id,
  });

  return { projetoQuery, projeto: projetoQuery.data?.items[0] };
};

export default useProjetoDetalhe;
