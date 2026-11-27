import { notifications } from "@mantine/notifications";
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getNextPageParam, queryKeys } from "@/config/reactQuery";
import type {
  OrganizacaoConsultaInputDto,
  UsuarioConsultaInputDto,
  UsuarioInputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

type QueryConfig = { enabled: boolean };
type ConsultaQueryConfig<TConsulta> = {
  enabled: boolean;
  consulta?: TConsulta;
};

type Options = {
  id?: string | undefined;
  usuario?: QueryConfig;
  usuarios?: ConsultaQueryConfig<UsuarioConsultaInputDto>;
  usuariosInfinite?: ConsultaQueryConfig<UsuarioConsultaInputDto>;
  organizacoes?: ConsultaQueryConfig<OrganizacaoConsultaInputDto>;
};

export const useUsuario = ({
  id = undefined,
  usuario = { enabled: false },
  usuarios = { enabled: false, consulta: {} },
  usuariosInfinite = { enabled: false, consulta: {} },
  organizacoes = { enabled: false, consulta: {} },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const excluirUsuario = appDependenciesContainer.resolve("excluirUsuario");
  const listarOrganizacoes =
    appDependenciesContainer.resolve("listarOrganizacoes");
  const listarUsuarios = appDependenciesContainer.resolve("listarUsuarios");
  const obterUsuario = appDependenciesContainer.resolve("obterUsuario");
  const atualizarUsuario = appDependenciesContainer.resolve("atualizarUsuario");
  const criarUsuario = appDependenciesContainer.resolve("criarUsuario");
  const queryClient = useQueryClient();

  const handleMutationSuccess = (message: string) => {
    notifications.show({ title: "Usuários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: queryKeys.listas("usuario") });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes("usuario") });
  };

  const handleMutationError = (error: Error) => {
    notifications.show({
      title: "Usuários",
      message: error.message,
      color: "red",
    });
  };

  const usuarioQuery = useQuery({
    queryKey: queryKeys.detalhe("usuario", id),
    queryFn: () => obterUsuario(Number(id)),
    enabled: usuario.enabled && !!id,
  });

  const usuariosQuery = useQuery({
    queryKey: queryKeys.lista("usuario", usuarios.consulta),
    queryFn: () => listarUsuarios(usuarios.consulta),
    enabled: usuarios.enabled,
    placeholderData: keepPreviousData,
  });

  const usuariosInfiniteQuery = useInfiniteQuery({
    queryKey: queryKeys.infinite("usuario", usuariosInfinite.consulta),
    queryFn: ({ pageParam = 1 }) =>
      listarUsuarios({
        ...usuariosInfinite.consulta,
        pagina: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: usuariosInfinite.enabled,
  });

  const organizacoesQuery = useQuery({
    queryKey: queryKeys.lista("organizacao", organizacoes.consulta),
    queryFn: () => listarOrganizacoes(organizacoes.consulta),
    enabled: organizacoes.enabled,
  });

  const createUsuarioMutation = useMutation({
    mutationFn: (form: UsuarioInputDto) => criarUsuario(form),
    onSuccess: () => handleMutationSuccess("Usuário cadastrado com sucesso!"),
    onError: handleMutationError,
  });

  const deleteUsuarioMutation = useMutation({
    mutationFn: (deleteId: number) => excluirUsuario(deleteId),
    onSuccess: () => handleMutationSuccess("Usuário removido com sucesso!"),
    onError: handleMutationError,
  });

  const updateUsuarioMutation = useMutation({
    mutationFn: ({ id, form }: { id: string; form: UsuarioInputDto }) =>
      atualizarUsuario(Number(id), form),
    onSuccess: () =>
      handleMutationSuccess("Dados do usuário atualizados com sucesso!"),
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
      isPlaceholderData: usuariosQuery.isPlaceholderData,
      refetch: usuariosQuery.refetch,
    },
    usuariosInfinite: {
      data: usuariosInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: usuariosInfiniteQuery.fetchNextPage,
      hasNextPage: usuariosInfiniteQuery.hasNextPage,
      isFetchingNextPage: usuariosInfiniteQuery.isFetchingNextPage,
      isPending: usuariosInfiniteQuery.isPending,
    },
    organizacoes: {
      data: organizacoesQuery.data,
      error: organizacoesQuery.error,
      isError: organizacoesQuery.isError,
      isPending: organizacoesQuery.isPending,
      refetch: organizacoesQuery.refetch,
    },
    createUsuarioMutation,
    deleteUsuarioMutation,
    updateUsuarioMutation,
  };
};
