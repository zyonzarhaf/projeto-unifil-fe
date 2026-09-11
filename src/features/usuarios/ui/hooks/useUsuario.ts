import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useDIContainer } from "@/ui/context";

import type { UsuarioCreationDto } from "../../infrastructure";

type QueryConfig = {
  enabled: boolean;
  params?: Record<string, unknown>;
};

type Options = {
  id?: string | undefined;
  usuario?: QueryConfig;
  usuarios?: QueryConfig;
  usuariosInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useUsuario = ({
  id = undefined,
  usuario = { enabled: false },
  usuarios = { enabled: false, params: {} },
  usuariosInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const usuarioRepository = useDIContainer("usuarioRepository");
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
    queryFn: () => usuarioRepository.getUsuarioById(Number(id)),
    enabled: usuario.enabled && !!id,
  });

  const usuariosQuery = useQuery({
    queryKey: ["usuarios", usuarios.params],
    queryFn: () => usuarioRepository.findUsuarios(usuarios.params),
    enabled: usuarios.enabled,
  });

  const usuariosInfiniteQuery = useInfiniteQuery({
    queryKey: ["usuarios", "infinite", usuariosInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      usuarioRepository.findUsuarios({ ...usuariosInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: usuariosInfinite.enabled,
  });

  const createUsuarioMutation = useMutation({
    mutationFn: (dto: UsuarioCreationDto) => usuarioRepository.createUsuario(dto),
    onSuccess: () => handleMutationSuccess(
      "Usuário cadastrado com sucesso!",
      onCreateSuccess
    ),
    onError: handleMutationError,
  });

  const deleteUsuarioMutation = useMutation({
    mutationFn: (deleteId: number) => usuarioRepository.deleteUsuarioById(deleteId),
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
      usuarioRepository.updateUsuarioById(Number(id), dto),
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
    usuariosInfinite: {
      data: usuariosInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: usuariosInfiniteQuery.fetchNextPage,
      hasNextPage: usuariosInfiniteQuery.hasNextPage,
      isFetchingNextPage: usuariosInfiniteQuery.isFetchingNextPage,
      isPending: usuariosInfiniteQuery.isPending,
    },
    createUsuarioMutation,
    deleteUsuarioMutation,
    updateUsuarioMutation,
  };
};

export default useUsuario;
