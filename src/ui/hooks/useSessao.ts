import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/config/reactQuery";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";
import { useAuth } from "@/ui/context/useAuth";

type QueryConfig = { enabled: boolean };

type Options = {
  organizacoes?: QueryConfig;
  projetos?: QueryConfig;
};

// Organização, projeto e permissões vêm do token: as trocas reemitem o token e
// o AuthProvider relê o usuário
export const useSessao = ({
  organizacoes = { enabled: false },
  projetos = { enabled: false },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const listarOrganizacoesDaSessao = appDependenciesContainer.resolve(
    "listarOrganizacoesDaSessao"
  );
  const listarProjetosDaSessao = appDependenciesContainer.resolve(
    "listarProjetosDaSessao"
  );
  const trocarOrganizacao =
    appDependenciesContainer.resolve("trocarOrganizacao");
  const trocarProjeto = appDependenciesContainer.resolve("trocarProjeto");
  const { recarregarSessao } = useAuth();
  const queryClient = useQueryClient();

  const organizacoesQuery = useQuery({
    queryKey: queryKeys.sessao("organizacoes"),
    queryFn: () => listarOrganizacoesDaSessao(),
    enabled: organizacoes.enabled,
  });

  const projetosQuery = useQuery({
    queryKey: queryKeys.sessao("projetos"),
    queryFn: () => listarProjetosDaSessao(),
    enabled: projetos.enabled,
  });

  // Remove toda query cuja key não começa com nenhuma das preservadas
  const removeQueriesExceto = (preservadas: string[][]) =>
    queryClient.removeQueries({
      predicate: (query) =>
        !preservadas.some((queryKey) =>
          queryKey.every((parte, i) => query.queryKey[i] === parte)
        ),
    });

  const handleMutationError = (title: string) => (error: Error) => {
    notifications.show({ title, message: error.message, color: "red" });
  };

  const updateOrganizacaoMutation = useMutation({
    mutationFn: (organizacaoId: number) => trocarOrganizacao(organizacaoId),
    onSuccess: () => {
      removeQueriesExceto(queryKeys.sobreviveATroca("organizacao"));
      recarregarSessao();
    },
    onError: handleMutationError("Organizações"),
  });

  const updateProjetoMutation = useMutation({
    mutationFn: (projetoId: number) => trocarProjeto(projetoId),
    onSuccess: () => {
      removeQueriesExceto(queryKeys.sobreviveATroca("projeto"));
      recarregarSessao();
    },
    onError: handleMutationError("Projetos"),
  });

  return {
    organizacoes: {
      data: organizacoesQuery.data,
      error: organizacoesQuery.error,
      isError: organizacoesQuery.isError,
      isPending: organizacoesQuery.isPending,
      refetch: organizacoesQuery.refetch,
    },
    projetos: {
      data: projetosQuery.data,
      error: projetosQuery.error,
      isError: projetosQuery.isError,
      isPending: projetosQuery.isPending,
      refetch: projetosQuery.refetch,
    },
    updateOrganizacaoMutation,
    updateProjetoMutation,
  };
};
