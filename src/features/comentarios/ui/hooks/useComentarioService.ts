import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  comentario?: QueryConfig;
  comentarios?: QueryConfig;
  comentariosInfinite?: QueryConfig;
};

const useComentarioService = ({
  id = undefined,
  comentario = { enabled: false },
  comentarios = { enabled: false },
  comentariosInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const comentarioService = useService("comentarioService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const comentarioQuery = useQuery({
    queryKey: ["comentario", id],
    queryFn: () => comentarioService.getComentarioById(Number(id)),
    enabled: comentario.enabled && !!id,
  });

  const comentariosQuery = useQuery({
    queryKey: ["comentarios", comentarios.params],
    queryFn: () => comentarioService.findComentarios(comentarios.params),
    enabled: comentarios.enabled,
  });

  const comentariosInfiniteQuery = useInfiniteQuery({
    queryKey: ["comentarios", "infinite", comentariosInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      comentarioService.findComentarios({ ...comentariosInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: comentariosInfinite.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Comentários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["comentarios"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Comentários", message: error.message, color: "red" });
  };

  const createComentarioMutation = useMutation({
    mutationFn: (dto: unknown) => comentarioService.createComentario(dto),
    onSuccess: () => handleSuccess("Comentário criado com sucesso!", true),
    onError: handleError,
  });

  const updateComentarioMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: unknown }) =>
      comentarioService.updateComentarioById(Number(id), dto),
    onSuccess: () => handleSuccess("Comentário atualizado com sucesso!", true),
    onError: handleError,
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (id: number) => comentarioService.deleteComentarioById(id),
    onSuccess: () => handleSuccess("Comentário removido com sucesso!"),
    onError: handleError,
  });

  return {
    comentario: {
      data: comentarioQuery.data,
      error: comentarioQuery.error,
      isError: comentarioQuery.isError,
      isPending: comentarioQuery.isPending,
    },
    comentarios: {
      data: comentariosQuery.data,
      error: comentariosQuery.error,
      isError: comentariosQuery.isError,
      isPending: comentariosQuery.isPending,
    },
    comentariosInfinite: {
      data: comentariosInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: comentariosInfiniteQuery.fetchNextPage,
      hasNextPage: comentariosInfiniteQuery.hasNextPage,
      isFetchingNextPage: comentariosInfiniteQuery.isFetchingNextPage,
      isPending: comentariosInfiniteQuery.isPending,
    },
    createComentarioMutation,
    updateComentarioMutation,
    deleteComentarioMutation,
  };
};

export default useComentarioService;
