import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ComentarioCreationDto } from "@/infrastructure";
import { useDIContainer } from "@/ui/context";

const useTarefaDetalhe = (id: string) => {
  const tarefaRepository = useDIContainer("tarefaRepository");
  const comentarioRepository = useDIContainer("comentarioRepository");
  const queryClient = useQueryClient();

  const tarefaQuery = useQuery({
    queryKey: ["tarefa", id],
    queryFn: () => tarefaRepository.getTarefaById(Number(id)),
    enabled: !!id,
  });

  const comentariosQuery = useQuery({
    queryKey: ["comentarios", { tarefa_id: id }],
    queryFn: () => comentarioRepository.findComentarios({ "filter[tarefa_id]": id }),
    enabled: !!id,
  });

  const createComentarioMutation = useMutation({
    mutationFn: (dto: ComentarioCreationDto) => comentarioRepository.createComentario(dto),
    onSuccess: () => {
      notifications.show({ title: "Comentários", message: "Comentário adicionado!", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["comentarios", { tarefa_id: id }] });
    },
    onError: (error: Error) => {
      notifications.show({ title: "Comentários", message: error.message, color: "red" });
    },
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (comentarioId: number) => comentarioRepository.deleteComentarioById(comentarioId),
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
      comentarioRepository.updateComentarioById(comentarioId, { conteudo }),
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
