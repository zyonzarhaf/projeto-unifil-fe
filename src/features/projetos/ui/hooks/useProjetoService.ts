import { notifications } from "@mantine/notifications";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

type QueryConfig = { enabled: boolean; params?: Record<string, unknown> };

type Options = {
  id?: string | undefined;
  projeto?: QueryConfig;
  projetos?: QueryConfig;
};

const useProjetoService = ({
  id = undefined,
  projeto = { enabled: false },
  projetos = { enabled: false },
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
    mutationFn: ({ id, payload }: { id: string; payload: unknown }) =>
      projetoService.updateProjetoById(Number(id), payload),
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
    createProjetoMutation,
    updateProjetoMutation,
    deleteProjetoMutation,
  };
};

export default useProjetoService;
