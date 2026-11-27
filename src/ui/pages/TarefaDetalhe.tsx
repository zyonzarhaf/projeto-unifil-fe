import {
  Badge,
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useMemo } from "react";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { CommentEditor } from "@/ui/components/comments/CommentEditor";
import { CommentThread } from "@/ui/components/comments/CommentThread";
import {
  type CommentItem,
  type CommentThreadLabels,
} from "@/ui/components/comments/types";
import { PageLoader } from "@/ui/components/PageLoader";
import { useAuth } from "@/ui/context/useAuth";
import { useInicio } from "@/ui/hooks/useInicio";
import { useTarefa } from "@/ui/hooks/useTarefa";
import { TarefaDetailPresenter } from "@/ui/presenters/TarefaDetailPresenter";
import { toLocalDateString } from "@/ui/utils/formatters";

const commentLabels: CommentThreadLabels = {
  empty: "Nenhum comentário ainda.",
  deleted: "Este comentário foi removido.",
  reply: "Responder",
  edit: "Editar",
  delete: "Remover",
  save: "Salvar",
  form: { placeholder: "Escreva um comentário...", submit: "Comentar" },
  deleteConfirm: {
    title: "Remover comentário",
    message: "Deseja remover este comentário? As respostas serão mantidas.",
    confirm: "Remover",
    cancel: "Cancelar",
  },
};

export const TarefaDetalhe = () => {
  const inicio = useInicio();
  const { id } = useParams<{ id: string }>();
  const {
    tarefa: tarefaQuery,
    comentarios: comentariosQuery,
    createComentarioMutation,
    deleteComentarioMutation,
    updateComentarioMutation,
  } = useTarefa({
    id,
    tarefa: { enabled: !!id },
    comentarios: {
      enabled: !!id,
      consulta: { filtros: { tarefaId: Number(id) } },
    },
  });
  const tarefa = TarefaDetailPresenter({ tarefa: tarefaQuery.data?.items[0] });
  const { user } = useAuth();
  const usuarioId = user?.id;

  const comments = useMemo<CommentItem[]>(
    () =>
      (comentariosQuery.data?.items ?? []).map((c) => {
        // sem usuário logado, as ações ficam liberadas (comportamento anterior)
        const isAuthor = !usuarioId || c.usuarioId === usuarioId;

        return {
          id: c.id,
          parentId: c.parentId,
          author: c.usuarioNome ?? `Usuário #${c.usuarioId}`,
          content: c.conteudo ?? "",
          timestamp:
            toLocalDateString(c.createdAt, { datetime: true }) ?? c.createdAt,
          deleted: !!c.deletedAt,
          canEdit: isAuthor,
          canDelete: isAuthor,
        };
      }),
    [comentariosQuery.data, usuarioId]
  );

  if (tarefaQuery.isPending) return <PageLoader />;

  const links = [
    inicio,
    { url: "/tarefas", label: "Tarefas" },
    { url: `/tarefas/${id}`, label: tarefa?.titulo ?? "Detalhe" },
  ];

  const handleComment = (conteudo: string, parentId?: number) => {
    createComentarioMutation.mutate({
      tarefaId: Number(id),
      conteudo,
      ...(parentId && { parentId }),
    });
  };

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" mb="lg">
        <Button variant="light" component={NavLink} to="/tarefas">
          Voltar
        </Button>
        <Button component={NavLink} to={`/tarefas/${id}/editar`}>
          Editar
        </Button>
      </Group>

      {tarefa && (
        <Paper p="xl" mb="lg">
          <Stack gap="xs">
            <Title order={3}>{tarefa.titulo}</Title>
            {tarefa.descricao && <Text>{tarefa.descricao}</Text>}
            <Group gap="sm">
              {tarefa.statusDescricao && (
                <Badge>{tarefa.statusDescricao}</Badge>
              )}
              {tarefa.etapaDescricao && (
                <Badge variant="outline">{tarefa.etapaDescricao}</Badge>
              )}
            </Group>
            <Text size="sm" c="dimmed">
              Responsável:{" "}
              {tarefa.usuarioNome ?? `Usuário #${tarefa.usuarioId}`}
            </Text>
            <Group gap="lg">
              {tarefa.dataInicio && (
                <Text size="sm">Início: {tarefa.dataInicio}</Text>
              )}
              {tarefa.dataFim && <Text size="sm">Fim: {tarefa.dataFim}</Text>}
            </Group>
          </Stack>
        </Paper>
      )}

      <Title order={4} mb="sm">
        Comentários
      </Title>
      <CommentThread
        comments={comments}
        labels={commentLabels}
        onReply={(conteudo, parentId) =>
          handleComment(conteudo, Number(parentId))
        }
        onEdit={(comentarioId, conteudo) =>
          updateComentarioMutation.mutate({
            comentarioId: Number(comentarioId),
            conteudo,
          })
        }
        onDelete={(comentarioId) =>
          deleteComentarioMutation.mutate(Number(comentarioId))
        }
        replying={createComentarioMutation.isPending}
        editing={updateComentarioMutation.isPending}
        deleting={deleteComentarioMutation.isPending}
      />

      <Title order={5} mt="lg" mb="xs">
        Novo Comentário
      </Title>
      <CommentEditor
        labels={commentLabels.form}
        onSubmit={handleComment}
        loading={createComentarioMutation.isPending}
      />
    </Container>
  );
};
