import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ComentarioCreationDto } from "@/infrastructure";
import { useService } from "@/ui/context";

const useTarefaDetalhe = (id: string) => {
  const tarefaService = useService("tarefaService");
  const comentarioService = useService("comentarioService");
  const queryClient = useQueryClient();

  const tarefaQuery = useQuery({
    queryKey: ["tarefa", id],
    queryFn: () => tarefaService.getTarefaById(Number(id)),
    enabled: !!id,
  });

  const comentariosQuery = useQuery({
    queryKey: ["comentarios", { tarefa_id: id }],
    queryFn: () => comentarioService.findComentarios({ "filter[tarefa_id]": id }),
    enabled: !!id,
  });

  const createComentarioMutation = useMutation({
    mutationFn: (dto: ComentarioCreationDto) => comentarioService.createComentario(dto),
    onSuccess: () => {
      notifications.show({ title: "Comentários", message: "Comentário adicionado!", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["comentarios", { tarefa_id: id }] });
    },
    onError: (error: Error) => {
      notifications.show({ title: "Comentários", message: error.message, color: "red" });
    },
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (comentarioId: number) => comentarioService.deleteComentarioById(comentarioId),
    onSuccess: () => {
      notifications.show({ title: "Comentários", message: "Comentário removido.", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["comentarios", { tarefa_id: id }] });
    },
    onError: (error: Error) => {
      notifications.show({ title: "Comentários", message: error.message, color: "red" });
    },
  });

  const updateComentarioMutation = useMutation({
    mutationFn: ({ comentarioId, conteudo }: { comentarioId: number; conteudo: string }) =>
      comentarioService.updateComentarioById(comentarioId, { conteudo }),
    onSuccess: () => {
      notifications.show({ title: "Comentários", message: "Comentário editado.", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["comentarios", { tarefa_id: id }] });
    },
    onError: (error: Error) => {
      notifications.show({ title: "Comentários", message: error.message, color: "red" });
    },
  });

  return {
    tarefaQuery,
    tarefa: tarefaQuery.data?.items[0],
    comentarios: comentariosQuery.data?.items ?? [],
    createComentarioMutation,
    deleteComentarioMutation,
    updateComentarioMutation,
  };
};

export default useTarefaDetalhe;
