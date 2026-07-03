import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  projeto?: QueryConfig;
  projetos?: QueryConfig;
  projetosInfinite?: QueryConfig;
};

const useProjetoService = ({
  id = undefined,
  projeto = { enabled: false },
  projetos = { enabled: false },
  projetosInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const projetoService = useService("projetoService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const projetoQuery = useQuery({
    queryKey: ["projeto", id],
    queryFn: () => projetoService.getProjetoById(Number(id)),
    enabled: projeto.enabled && !!id,
  });

  const projetosQuery = useQuery({
    queryKey: ["projetos", projetos.params],
    queryFn: () => projetoService.findProjetos(projetos.params),
    enabled: projetos.enabled,
  });

  const projetosInfiniteQuery = useInfiniteQuery({
    queryKey: ["projetos", "infinite", projetosInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      projetoService.findProjetos({ ...projetosInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: projetosInfinite.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Projetos", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["projetos"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Projetos", message: error.message, color: "red" });
  };

  const createProjetoMutation = useMutation({
    mutationFn: (dto: unknown) => projetoService.createProjeto(dto),
    onSuccess: () => handleSuccess("Projeto criado com sucesso!", true),
    onError: handleError,
  });

  const updateProjetoMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: unknown }) =>
      projetoService.updateProjetoById(Number(id), dto),
    onSuccess: () => handleSuccess("Projeto atualizado com sucesso!", true),
    onError: handleError,
  });

  const deleteProjetoMutation = useMutation({
    mutationFn: (id: number) => projetoService.deleteProjetoById(id),
    onSuccess: () => handleSuccess("Projeto removido com sucesso!"),
    onError: handleError,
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

export default useProjetoService;
