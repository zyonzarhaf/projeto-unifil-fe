import { notifications } from "@mantine/notifications";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import type { MetodologiaCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  metodologia?: QueryConfig;
  metodologias?: QueryConfig;
  metodologiasInfinite?: QueryConfig;
};

const useMetodologiaService = ({
  id = undefined,
  metodologia = { enabled: false },
  metodologias = { enabled: false },
  metodologiasInfinite = { enabled: false, params: {} },
}: Options = {}) => {
  const metodologiaService = useService("metodologiaService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const metodologiaQuery = useQuery({
    queryKey: ["metodologia", id],
    queryFn: () => metodologiaService.getMetodologiaById(Number(id)),
    enabled: metodologia.enabled && !!id,
  });

  const metodologiasQuery = useQuery({
    queryKey: ["metodologias", metodologias.params],
    queryFn: () => metodologiaService.findMetodologias(metodologias.params),
    enabled: metodologias.enabled,
  });

  const metodologiasInfiniteQuery = useInfiniteQuery({
    queryKey: ["metodologias", "infinite", metodologiasInfinite.params],
    queryFn: ({ pageParam = 1 }) =>
      metodologiaService.findMetodologias({ ...metodologiasInfinite.params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: metodologiasInfinite.enabled,
  });

  const handleSuccess = (message: string, redirect?: boolean) => {
    notifications.show({ title: "Metodologias", message, color: "green" });
    queryClient.invalidateQueries({ queryKey: ["metodologias"] });
    if (redirect) navigate(-1);
  };

  const handleError = (error: Error) => {
    notifications.show({ title: "Metodologias", message: error.message, color: "red" });
  };

  const createMetodologiaMutation = useMutation({
    mutationFn: (dto: MetodologiaCreationDto) => metodologiaService.createMetodologia(dto),
    onSuccess: () => handleSuccess("Metodologia criada com sucesso!", true),
    onError: handleError,
  });

  const updateMetodologiaMutation = useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: Partial<MetodologiaCreationDto> }) =>
      metodologiaService.updateMetodologiaById(Number(id), dto),
    onSuccess: () => handleSuccess("Metodologia atualizada com sucesso!", true),
    onError: handleError,
  });

  const deleteMetodologiaMutation = useMutation({
    mutationFn: (id: number) => metodologiaService.deleteMetodologiaById(id),
    onSuccess: () => handleSuccess("Metodologia removida com sucesso!"),
    onError: handleError,
  });

  return {
    metodologia: {
      data: metodologiaQuery.data,
      error: metodologiaQuery.error,
      isError: metodologiaQuery.isError,
      isPending: metodologiaQuery.isPending,
    },
    metodologias: {
      data: metodologiasQuery.data,
      error: metodologiasQuery.error,
      isError: metodologiasQuery.isError,
      isPending: metodologiasQuery.isPending,
    },
    metodologiasInfinite: {
      data: metodologiasInfiniteQuery.data?.pages.flatMap((p) => p.items) ?? [],
      fetchNextPage: metodologiasInfiniteQuery.fetchNextPage,
      hasNextPage: metodologiasInfiniteQuery.hasNextPage,
      isFetchingNextPage: metodologiasInfiniteQuery.isFetchingNextPage,
      isPending: metodologiasInfiniteQuery.isPending,
    },
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
  };
};

export default useMetodologiaService;
