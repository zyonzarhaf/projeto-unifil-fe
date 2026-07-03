import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useService } from "@/ui/context";

import type { UsuarioCreationDto } from "../../infrastructure";

type QueryConfig = {
  enabled: boolean;
  params?: Record<string, unknown>;
};

type Options = {
  id?: string | undefined;
  usuario?: QueryConfig;
  usuarios?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useUsuarioService = ({
  id = undefined,
  usuario = { enabled: false },
  usuarios = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const usuarioService = useService("usuarioService");
  const queryClient = useQueryClient();

  const handleMutationSuccess = (
    message: string,
    callback?: () => void
  ) => {
    notifications.show({ title: "Usuários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    queryClient.invalidateQueries({ queryKey: ["usuario"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Usuários",
      message: error.message,
      color: "red",
    });
  };

  const usuarioQuery = useQuery({
    queryKey: ["usuario", id],
    queryFn: () => usuarioService.getUsuarioById(Number(id)),
    enabled: usuario.enabled && !!id,
  });

  const usuariosQuery = useQuery({
    queryKey: ["usuarios", usuarios.params],
    queryFn: () => usuarioService.findUsuarios(usuarios.params),
    enabled: usuarios.enabled,
  });

  const createUsuarioMutation = useMutation({
    mutationFn: (dto: UsuarioCreationDto) => usuarioService.createUsuario(dto),
    onSuccess: () => handleMutationSuccess(
      "Usuário cadastrado com sucesso!",
      onCreateSuccess
    ),
    onError: handleMutationError,
  });

  const deleteUsuarioMutation = useMutation({
    mutationFn: (deleteId: number) => usuarioService.deleteUsuarioById(deleteId),
    onSuccess: () => handleMutationSuccess(
      "Usuário removido com sucesso!",
      onDeleteSuccess
    ),
    onError: handleMutationError,
  });

  const updateUsuarioMutation = useMutation({
    mutationFn: ({ id, dto }: {
      id: string;
      dto: Partial<UsuarioCreationDto>;
    }) =>
      usuarioService.updateUsuarioById(Number(id), dto),
    onSuccess: () => handleMutationSuccess(
      "Dados do usuário atualizados com sucesso!",
      onUpdateSuccess
    ),
    onError: handleMutationError,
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
      refetch: usuariosQuery.refetch,
    },
    createUsuarioMutation,
    deleteUsuarioMutation,
    updateUsuarioMutation,
  };
};

export default useUsuarioService;
