import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";

import { useService } from "@/ui/context";

const useProjetoMembros = (projetoId: string) => {
  const tenantUsuarioService = useService("tenantUsuarioService");
  const projetoUsuarioService = useService("projetoUsuarioService");
  const queryClient = useQueryClient();

  const tenantUsuariosQuery = useQuery({
    queryKey: ["tenantUsuarios"],
    queryFn: () => tenantUsuarioService.findTenantUsuarios(),
  });

  const projetoUsuariosQuery = useQuery({
    queryKey: ["projetoUsuarios", projetoId],
    queryFn: () => projetoUsuarioService.findProjetoUsuarios(projetoId),
    enabled: !!projetoId,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["projetoUsuarios", projetoId] });
    queryClient.invalidateQueries({ queryKey: ["projeto", projetoId] });
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Membros", message: error.message, color: "red" });
  };

  const addMembro = useMutation({
    mutationFn: (usuarioId: number) => projetoUsuarioService.addProjetoUsuario(projetoId, usuarioId),
    onSuccess: () => {
      notifications.show({ title: "Membros", message: "Membro adicionado com sucesso!", color: "green" });
      invalidate();
    },
    onError: handleError,
  });

  const removeMembro = useMutation({
    mutationFn: (usuarioId: number) => projetoUsuarioService.removeProjetoUsuario(projetoId, usuarioId),
    onSuccess: () => {
      notifications.show({ title: "Membros", message: "Membro removido com sucesso!", color: "green" });
      invalidate();
    },
    onError: handleError,
  });

  const membros = projetoUsuariosQuery.data?.items ?? [];
  const membroIds = new Set(membros.map((m) => m.id));

  const availableUsuarios = useMemo(
    () => (tenantUsuariosQuery.data?.items ?? []).filter((u) => !membroIds.has(u.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tenantUsuariosQuery.data, projetoUsuariosQuery.data]
  );

  return {
    tenantUsuariosQuery,
    projetoUsuariosQuery,
    membros,
    availableUsuarios,
    addMembro,
    removeMembro,
  };
};

export default useProjetoMembros;
