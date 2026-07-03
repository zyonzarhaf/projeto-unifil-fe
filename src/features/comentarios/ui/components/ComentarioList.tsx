import { Box, Divider, Group, Stack, Text, UnstyledButton } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconCornerDownRight, IconPencil, IconTrash } from "@tabler/icons-react";
import { useState } from "react";

import type { Comentario } from "@/domain-model";

import ComentarioForm from "./ComentarioForm";

type Props = {
  comentarios: Comentario[];
  currentUserId?: number | undefined;
  onReply?: ((conteudo: string, parentId: number) => void) | undefined;
  onEdit?: ((comentarioId: number, conteudo: string) => void) | undefined;
  onDelete?: ((comentarioId: number) => void) | undefined;
  replyLoading?: boolean | undefined;
  editLoading?: boolean | undefined;
  deleteLoading?: boolean | undefined;
};

const LINE_COLOR = "var(--mantine-color-default-border)";
const CONNECTOR_WIDTH = 24;
const LINE_WIDTH = 2;
const LINE_LEFT = CONNECTOR_WIDTH / 2 - LINE_WIDTH / 2;

const Connector = ({ isLast }: { isLast: boolean }) => (
  <Box w={CONNECTOR_WIDTH} miw={CONNECTOR_WIDTH} style={{ position: "relative" }}>
    <Box
      style={{
        position: "absolute",
        left: LINE_LEFT,
        top: 0,
        bottom: isLast ? "50%" : 0,
        width: LINE_WIDTH,
        backgroundColor: LINE_COLOR,
      }}
    />
    <Box
      style={{
        position: "absolute",
        left: LINE_LEFT,
        top: "50%",
        width: CONNECTOR_WIDTH / 2,
        height: LINE_WIDTH,
        backgroundColor: LINE_COLOR,
      }}
    />
  </Box>
);

const CommentContent = ({
  comentario: c,
  currentUserId,
  onReply,
  onEdit,
  onDelete,
  replyLoading,
  editLoading,
  deleteLoading,
}: {
  comentario: Comentario;
  currentUserId?: number | undefined;
  onReply?: Props["onReply"] | undefined;
  onEdit?: Props["onEdit"] | undefined;
  onDelete?: Props["onDelete"] | undefined;
  replyLoading: boolean;
  editLoading: boolean;
  deleteLoading: boolean;
}) => {
  const [replyingTo, setReplyingTo] = useState(false);
  const [editing, setEditing] = useState(false);

  if (c.deletedAt) {
    return (
      <Text size="sm" c="dimmed" fs="italic" py={4}>
        Este comentário foi removido.
      </Text>
    );
  }

  return (
    <>
      <Group gap={6} mb={2}>
        <Text fw={600} size="sm">{c.user ? [c.user.nome, c.user.sobrenome].filter(Boolean).join(" ") : `Usuário #${c.userId}`}</Text>
        <Text size="xs" c="dimmed">· {new Date(c.createdAt).toLocaleString("pt-BR")}</Text>
      </Group>
      {editing && onEdit ? (
        <Box mb="xs">
          <ComentarioForm
            initialValue={c.conteudo}
            onSubmit={(conteudo) => {
              onEdit(c.id, conteudo);
              setEditing(false);
            }}
            loading={editLoading}
            submitLabel="Salvar"
          />
        </Box>
      ) : (
        <Text size="sm" mb={4}>{c.conteudo}</Text>
      )}
      <Group gap="xs" mb={2}>
        {onReply && (
          <UnstyledButton onClick={() => setReplyingTo(!replyingTo)}>
            <Group gap={4}>
              <IconCornerDownRight size={14} />
              <Text size="xs" c="dimmed" fw={500}>Responder</Text>
            </Group>
          </UnstyledButton>
        )}
        {onEdit && !editing && (!currentUserId || c.userId === currentUserId) && (
          <UnstyledButton onClick={() => setEditing(true)}>
            <Group gap={4}>
              <IconPencil size={14} />
              <Text size="xs" fw={500}>Editar</Text>
            </Group>
          </UnstyledButton>
        )}
        {onDelete && (!currentUserId || c.userId === currentUserId) && (
          <UnstyledButton
            onClick={() =>
              modals.openConfirmModal({
                title: "Remover comentário",
                children: <Text size="sm">Deseja remover este comentário? As respostas serão mantidas.</Text>,
                labels: { confirm: "Remover", cancel: "Cancelar" },
                confirmProps: { color: "red" },
                onConfirm: () => onDelete(c.id),
              })
            }
            disabled={deleteLoading}
          >
            <Group gap={4}>
              <IconTrash size={14} />
              <Text size="xs" fw={500}>Remover</Text>
            </Group>
          </UnstyledButton>
        )}
      </Group>
      {replyingTo && onReply && (
        <Box mb="xs">
          <ComentarioForm
            onSubmit={(conteudo) => {
              onReply(conteudo, c.id);
              setReplyingTo(false);
            }}
            loading={replyLoading}
          />
        </Box>
      )}
    </>
  );
};

const SiblingGroup = ({
  comentarios,
  currentUserId,
  onReply,
  onEdit,
  onDelete,
  replyLoading = false,
  editLoading = false,
  deleteLoading = false,
  depth,
}: {
  comentarios: Comentario[];
  currentUserId?: number | undefined;
  onReply?: Props["onReply"] | undefined;
  onEdit?: Props["onEdit"] | undefined;
  onDelete?: Props["onDelete"] | undefined;
  replyLoading?: boolean | undefined;
  editLoading?: boolean | undefined;
  deleteLoading?: boolean | undefined;
  depth: number;
}) => (
  <>
    {comentarios.map((c, i) => {
      const isLast = i === comentarios.length - 1;
      const replies = c.replies ?? [];

      return (
        <Box key={c.id}>
          <Box style={{ display: "flex", minHeight: 40 }}>
            <Connector isLast={isLast} />
            <Box style={{ flex: 1, minWidth: 0, paddingTop: 4, paddingBottom: 4 }}>
              <CommentContent
                comentario={c}
                currentUserId={currentUserId}
                onReply={onReply}
                onEdit={onEdit}
                onDelete={onDelete}
                replyLoading={replyLoading}
                editLoading={editLoading}
                deleteLoading={deleteLoading}
              />
            </Box>
          </Box>

          {/* Replies: indented under this comment, with sibling connector lines */}
          {replies.length > 0 && (
            <Box style={{ display: "flex" }}>
              {/* Continue parent's vertical line if this isn't the last sibling */}
              {!isLast ? (
                <Box w={CONNECTOR_WIDTH} miw={CONNECTOR_WIDTH} style={{ position: "relative" }}>
                  <Box
                    style={{
                      position: "absolute",
                      left: LINE_LEFT,
                      top: 0,
                      bottom: 0,
                      width: LINE_WIDTH,
                      backgroundColor: LINE_COLOR,
                    }}
                  />
                </Box>
              ) : (
                <Box w={CONNECTOR_WIDTH} miw={CONNECTOR_WIDTH} />
              )}
              <Box style={{ flex: 1, minWidth: 0 }}>
                <SiblingGroup
                  comentarios={replies}
                  currentUserId={currentUserId}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  replyLoading={replyLoading}
                  editLoading={editLoading}
                  deleteLoading={deleteLoading}
                  depth={depth + 1}
                />
              </Box>
            </Box>
          )}
        </Box>
      );
    })}
  </>
);

const ComentarioList = ({
  comentarios,
  currentUserId,
  onReply,
  onEdit,
  onDelete,
  replyLoading = false,
  editLoading = false,
  deleteLoading = false,
}: Props) => {
  if (comentarios.length === 0) {
    return <Text c="dimmed">Nenhum comentário ainda.</Text>;
  }

  return (
    <Stack gap={0}>
      {comentarios.map((c, i) => {
        const replies = c.replies ?? [];
        return (
          <Box key={c.id}>
            {/* Root comment (no connector) */}
            <Box style={{ paddingTop: 4, paddingBottom: 4 }}>
              <CommentContent
                comentario={c}
                currentUserId={currentUserId}
                onReply={onReply}
                onEdit={onEdit}
                onDelete={onDelete}
                replyLoading={replyLoading}
                editLoading={editLoading}
                deleteLoading={deleteLoading}
              />
            </Box>
            {replies.length > 0 && (
              <SiblingGroup
                comentarios={replies}
                currentUserId={currentUserId}
                onReply={onReply}
                onEdit={onEdit}
                onDelete={onDelete}
                replyLoading={replyLoading}
                editLoading={editLoading}
                deleteLoading={deleteLoading}
                depth={1}
              />
            )}
            {i < comentarios.length - 1 && <Divider my="xs" />}
          </Box>
        );
      })}
    </Stack>
  );
};

export default ComentarioList;
