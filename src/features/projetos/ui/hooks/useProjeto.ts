import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { ProjetoCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  projeto?: QueryConfig;
  projetos?: QueryConfig;
  projetosInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useProjeto = ({
  id = undefined,
  projeto = { enabled: false },
  projetos = { enabled: false, params: {} },
  projetosInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const projetoRepository = useDIContainer("projetoRepository");
  const queryClient = useQueryClient();

  const projetoQuery = useQuery({
    queryKey: ["projeto", id],
    queryFn: () => projetoRepository.getProjetoById(Number(id)),
    enabled: projeto.enabled && !!id,
  });

  const projetosQuery = useQuery({
    queryKey: ["projetos", projetos.params],
    queryFn: () => projetoRepository.findProjetos(projetos.params),
    enabled: projetos.enabled,
  });

  const projetosInfiniteQuery = useInfiniteQuery({
    queryKey: ["projetos", "infinite", projetosInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      projetoRepository.findProjetos({ ...projetosInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: projetosInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Projetos", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["projetos"] });
    queryClient.invalidateQueries({ queryKey: ["projeto"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Projetos", message: error.message, color: "red" });
  };

  const createProjetoMutation = useMutation({
    mutationFn: (dto: ProjetoCreationDto) => projetoRepository.createProjeto(dto),
    onSuccess: () =>
      handleMutationSuccess("Projeto criado com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateProjetoMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<ProjetoCreationDto> }) =>
      projetoRepository.updateProjetoById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Projeto atualizado com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteProjetoMutation = useMutation({
    mutationFn: (id: number) => projetoRepository.deleteProjetoById(id),
    onSuccess: () =>
      handleMutationSuccess("Projeto removido com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
  });

  return {
    projeto: {
      data: projetoQuery.data,
      error: projetoQuery.error,
      isError: projetoQuery.isError,
      isPending: projetoQuery.isPending,
    },
    projetos: {
      data: projetosQuery.data,
      error: projetosQuery.error,
      isError: projetosQuery.isError,
      isPending: projetosQuery.isPending,
      refetch: projetosQuery.refetch,
    },
    projetosInfinite: {
      data: projetosInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: projetosInfiniteQuery.fetchNextPage,
      hasNextPage: projetosInfiniteQuery.hasNextPage,
      isFetchingNextPage: projetosInfiniteQuery.isFetchingNextPage,
      isPending: projetosInfiniteQuery.isPending,
    },
    createProjetoMutation,
    updateProjetoMutation,
    deleteProjetoMutation,
  };
};

export default useProjeto;
