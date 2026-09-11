import { useQuery } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

// TODO: implement addMembro/removeMembro once projeto-usuario
// endpoints are available in the backend.

const useProjetoMembros = (_projetoId: string) => {
  const usuarioRepository = useDIContainer("usuarioRepository");

  const usuariosQuery = useQuery({
    queryKey: ["usuarios"],
    queryFn: () => usuarioRepository.findUsuarios(),
  });

  return {
    membros: [] as { id: number }[],
    availableUsuarios: usuariosQuery.data?.items ?? [],
    usuariosQuery,
  };
};

export default useProjetoMembros;
