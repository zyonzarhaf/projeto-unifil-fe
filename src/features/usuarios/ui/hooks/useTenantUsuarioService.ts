import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string;
  usuario?: QueryConfig;
  usuarios?: QueryConfig;
};

const useTenantUsuarioService = ({
  id = undefined,
  usuario = { enabled: false },
  usuarios = { enabled: false },
}: Options = {}) => {
  const tenantUsuarioService = useService("tenantUsuarioService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const usuarioQuery = useQuery({
    queryKey: ["tenantUsuario", id],
    queryFn: () => tenantUsuarioService.getTenantUsuarioById(Number(id)),
    enabled: usuario.enabled && !!id,
  });

  const usuariosQuery = useQuery({
    queryKey: ["tenantUsuarios", usuarios.params],
    queryFn: () => tenantUsuarioService.findTenantUsuarios(usuarios.params),
    enabled: usuarios.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Usuários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["tenantUsuarios"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Usuários", message: error.message, color: "red" });
  };

  const createUsuarioMutation = useMutation({
    mutationFn: (dto: unknown) => tenantUsuarioService.createTenantUsuario(dto),
    onSuccess: () => handleSuccess("Usuário criado com sucesso!", true),
    onError: handleError,
  });

  const updateUsuarioMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: unknown }) =>
      tenantUsuarioService.updateTenantUsuarioById(Number(id), payload),
    onSuccess: () => handleSuccess("Usuário atualizado com sucesso!", true),
    onError: handleError,
  });

  const deleteUsuarioMutation = useMutation({
    mutationFn: (id: number) => tenantUsuarioService.deleteTenantUsuarioById(id),
    onSuccess: () => handleSuccess("Usuário removido com sucesso!"),
    onError: handleError,
  });

  return {
    usuario: {
      data: usuarioQuery.data,
      error: usuarioQuery.error,
      isError: usuarioQuery.isError,
      isPending: usuarioQuery.isPending,
    },
    usuarios: {
      data: usuariosQuery.data,
      error: usuariosQuery.error,
      isError: usuariosQuery.isError,
      isPending: usuariosQuery.isPending,
    },
    createUsuarioMutation,
    updateUsuarioMutation,
    deleteUsuarioMutation,
  };
};

export default useTenantUsuarioService;
