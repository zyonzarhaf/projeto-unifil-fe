import { Badge, Button, Container, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { NavLink, useParams } from "react-router";

import { ComentarioForm, ComentarioList } from "@/features/comentarios/ui/components";
import { BreadCrumbs, PageLoader } from "@/ui/components";
import { useAuth } from "@/ui/context";

import TarefaDetailAdapter from "../adapters/TarefaDetailAdapter";
import { useTarefaDetalhe } from "../hooks";

const TarefaDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const { tarefaQuery, tarefa: rawTarefa, createComentarioMutation, deleteComentarioMutation, updateComentarioMutation } = useTarefaDetalhe(id!);
  const tarefa = TarefaDetailAdapter({ tarefa: rawTarefa });
  const auth = useAuth();
  const currentUser = auth.data?.items[0];

  if (tarefaQuery.isPending) return <PageLoader />;

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/tarefas", label: "Tarefas" },
    { url: `/tarefas/${id}`, label: tarefa?.titulo ?? "Detalhe" },
  ];

  const handleComment = (conteudo: string, parentId?: number) => {
    createComentarioMutation.mutate({
      tarefa_id: Number(id),
      user_id: currentUser?.usuarioId,
      conteudo,
      ...(parentId && { parent_id: parentId }),
    });
  };

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" mb="lg">
        <Button variant="light" component={NavLink} to="/tarefas">Voltar</Button>
        <Button component={NavLink} to={`/tarefas/${id}/editar`}>Editar</Button>
      </Group>

      {tarefa && (
        <Paper shadow="sm" p="xl" radius="md" mb="lg">
          <Stack gap="xs">
            <Title order={3}>{tarefa.titulo}</Title>
            {tarefa.descricao && <Text>{tarefa.descricao}</Text>}
            <Group gap="sm">
              {tarefa.status && <Badge>{tarefa.status.descricao}</Badge>}
              {tarefa.etapa && <Badge variant="outline">{tarefa.etapa.descricao}</Badge>}
            </Group>
            <Text size="sm" c="dimmed">Responsável: {tarefa.user ? [tarefa.user.nome, tarefa.user.sobrenome].filter(Boolean).join(" ") : `Usuário #${tarefa.userId}`}</Text>
            <Group gap="lg">
              {tarefa.dataInicio && <Text size="sm">Início: {tarefa.dataInicio}</Text>}
              {tarefa.dataFim && <Text size="sm">Fim: {tarefa.dataFim}</Text>}
              {tarefa.dataVencimento && <Text size="sm">Vencimento: {tarefa.dataVencimento}</Text>}
            </Group>
          </Stack>
        </Paper>
      )}

      <Title order={4} mb="sm">Comentários</Title>
      <ComentarioList
        comentarios={tarefa?.comentarios ?? []}
        currentUserId={currentUser?.usuarioId}
        onReply={(conteudo, parentId) => handleComment(conteudo, parentId)}
        onEdit={(comentarioId, conteudo) => updateComentarioMutation.mutate({ comentarioId, conteudo })}
        onDelete={(comentarioId) => deleteComentarioMutation.mutate(comentarioId)}
        replyLoading={createComentarioMutation.isPending}
        editLoading={updateComentarioMutation.isPending}
        deleteLoading={deleteComentarioMutation.isPending}
      />

      <Title order={5} mt="lg" mb="xs">Novo Comentário</Title>
      <ComentarioForm
        onSubmit={handleComment}
        loading={createComentarioMutation.isPending}
      />
    </Container>
  );
};

export default TarefaDetalhe;
