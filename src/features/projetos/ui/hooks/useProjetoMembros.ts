import { useQuery } from "@tanstack/react-query";

import { useService } from "@/ui/context";

// TODO: implement addMembro/removeMembro once projeto-usuario
// endpoints are available in the backend.

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const useProjetoMembros = (projetoId: string) => {
  const usuarioService = useService("usuarioService");

  const usuariosQuery = useQuery({
    queryKey: ["usuarios"],
    queryFn: () => usuarioService.findUsuarios(),
  });

  return {
    membros: [] as { id: number }[],
    availableUsuarios: usuariosQuery.data?.items ?? [],
    usuariosQuery,
  };
};

export default useProjetoMembros;
