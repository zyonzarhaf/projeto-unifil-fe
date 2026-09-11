import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import type { ComentarioCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  comentario?: QueryConfig;
  comentarios?: QueryConfig;
  comentariosInfinite?: QueryConfig;
  onCreateSuccess?: () => void;
  onUpdateSuccess?: () => void;
  onDeleteSuccess?: () => void;
};

const useComentario = ({
  id = undefined,
  comentario = { enabled: false },
  comentarios = { enabled: false, params: {} },
  comentariosInfinite = { enabled: false, params: {} },
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
}: Options = {}) => {
  const comentarioRepository = useDIContainer("comentarioRepository");
  const queryClient = useQueryClient();

  const comentarioQuery = useQuery({
    queryKey: ["comentario", id],
    queryFn: () => comentarioRepository.getComentarioById(Number(id)),
    enabled: comentario.enabled && !!id,
  });

  const comentariosQuery = useQuery({
    queryKey: ["comentarios", comentarios.params],
    queryFn: () => comentarioRepository.findComentarios(comentarios.params),
    enabled: comentarios.enabled,
  });

  const comentariosInfiniteQuery = useInfiniteQuery({
    queryKey: ["comentarios", "infinite", comentariosInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      comentarioRepository.findComentarios({ ...comentariosInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: comentariosInfinite.enabled,
  });

  const handleMutationSuccess = (message: string, callback?: () => void) => {
    notifications.show({ title: "Comentários", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["comentarios"] });
    queryClient.invalidateQueries({ queryKey: ["comentario"] });
    callback?.();
  };

  const handleMutationError = (error: Error) => {
    notifications.show({ title: "Comentários", message: error.message, color: "red" });
  };

  const createComentarioMutation = useMutation({
    mutationFn: (dto: ComentarioCreationDto) => comentarioRepository.createComentario(dto),
    onSuccess: () =>
      handleMutationSuccess("Comentário criado com sucesso!", onCreateSuccess),
    onError: handleMutationError,
  });

  const updateComentarioMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<ComentarioCreationDto> }) =>
      comentarioRepository.updateComentarioById(Number(id), dto),
    onSuccess: () =>
      handleMutationSuccess("Comentário atualizado com sucesso!", onUpdateSuccess),
    onError: handleMutationError,
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (id: number) => comentarioRepository.deleteComentarioById(id),
    onSuccess: () =>
      handleMutationSuccess("Comentário removido com sucesso!", onDeleteSuccess),
    onError: handleMutationError,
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
      refetch: comentariosQuery.refetch,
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

export default useComentario;
