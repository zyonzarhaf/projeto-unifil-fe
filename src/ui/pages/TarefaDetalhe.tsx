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
import { IconMessagePlus } from "@tabler/icons-react";
import { useMemo, useState } from "react";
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
import { useTarefa } from "@/ui/hooks/useTarefa";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { TarefaDetailPresenter } from "@/ui/presenters/TarefaDetailPresenter";
import { toLocalDateString } from "@/ui/utils/formatters";

const commentLabels: CommentThreadLabels = {
  empty: "Nenhum comentário ainda.",
  deleted: "Este comentário foi removido.",
  reply: "Responder",
  edit: "Editar",
  delete: "Remover",
  save: "Salvar",
  form: {
    placeholder: "Escreva um comentário...",
    submit: "Comentar",
    cancel: "Cancelar",
  },
  deleteConfirm: {
    title: "Remover comentário",
    message: "Deseja remover este comentário? As respostas serão mantidas.",
    confirm: "Remover",
    cancel: "Cancelar",
  },
};

export const TarefaDetalhe = () => {
  const trilha = useTrilhaDaSessao("projeto");
  const [comentando, setComentando] = useState(false);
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
    ...trilha,
    { url: "/inicio", label: "Página Inicial" },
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
        <Button variant="light" component={NavLink} to="/inicio">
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
              {tarefa.prioridade && (
                <Badge variant="outline">Prioridade: {tarefa.prioridade}</Badge>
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
              {tarefa.horasGastas && (
                <Text size="sm">Horas gastas: {tarefa.horasGastas}</Text>
              )}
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

      {comentando ? (
        <>
          <Title order={5} mt="lg" mb="xs">
            Novo Comentário
          </Title>
          <CommentEditor
            labels={commentLabels.form}
            onSubmit={(conteudo) => {
              handleComment(conteudo);
              setComentando(false);
            }}
            onCancel={() => setComentando(false)}
            loading={createComentarioMutation.isPending}
          />
        </>
      ) : (
        <Button
          mt="lg"
          variant="outline"
          leftSection={<IconMessagePlus size={16} />}
          onClick={() => setComentando(true)}
        >
          Novo Comentário
        </Button>
      )}
    </Container>
  );
};
