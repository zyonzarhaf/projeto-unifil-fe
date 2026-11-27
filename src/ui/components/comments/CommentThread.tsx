import {
  Box,
  Divider,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import {
  IconCornerDownRight,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { CommentEditor } from "./CommentEditor";
import type { CommentId, CommentItem, CommentThreadLabels } from "./types";

type CommentNode = CommentItem & { replies: CommentNode[] };

type CommentThreadProps = {
  comments: CommentItem[];
  labels: CommentThreadLabels;
  onReply?: ((content: string, parentId: CommentId) => void) | undefined;
  onEdit?: ((id: CommentId, content: string) => void) | undefined;
  onDelete?: ((id: CommentId) => void) | undefined;
  replying?: boolean | undefined;
  editing?: boolean | undefined;
  deleting?: boolean | undefined;
};

// Props repassadas sem alteração a todos os níveis da árvore
type ThreadContext = Omit<CommentThreadProps, "comments">;

const buildTree = (comments: CommentItem[]): CommentNode[] => {
  const map = new Map<CommentId, CommentNode>();
  const roots: CommentNode[] = [];

  for (const c of comments) {
    map.set(c.id, { ...c, replies: [] });
  }

  for (const c of comments) {
    const node = map.get(c.id)!;
    const parent = c.parentId != null ? map.get(c.parentId) : undefined;
    if (parent) {
      parent.replies.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
};

const LINE_COLOR = "var(--app-border-subtle)";
const CONNECTOR_WIDTH = 24;
const LINE_WIDTH = 2;
const LINE_LEFT = CONNECTOR_WIDTH / 2 - LINE_WIDTH / 2;

const Connector = ({ isLast }: { isLast: boolean }) => (
  <Box
    w={CONNECTOR_WIDTH}
    miw={CONNECTOR_WIDTH}
    style={{ position: "relative" }}
  >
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

const Comment = ({
  comment: c,
  ctx,
}: {
  comment: CommentNode;
  ctx: ThreadContext;
}) => {
  const { labels, onReply, onEdit, onDelete, replying, editing, deleting } =
    ctx;
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  if (c.deleted) {
    return (
      <Text size="sm" c="dimmed" fs="italic" py={4}>
        {labels.deleted}
      </Text>
    );
  }

  return (
    <>
      <Group gap={6} mb={2}>
        <Text fw={600} size="sm">
          {c.author}
        </Text>
        <Text size="xs" c="dimmed">
          · {c.timestamp}
        </Text>
      </Group>
      {isEditing && onEdit ? (
        <Box mb="xs">
          <CommentEditor
            labels={{ ...labels.form, submit: labels.save }}
            initialValue={c.content}
            onSubmit={(content) => {
              onEdit(c.id, content);
              setIsEditing(false);
            }}
            onCancel={() => setIsEditing(false)}
            loading={editing}
          />
        </Box>
      ) : (
        <Text size="sm" mb={4}>
          {c.content}
        </Text>
      )}
      <Group gap="xs" mb={2}>
        {onReply && (
          <UnstyledButton onClick={() => setIsReplying(!isReplying)}>
            <Group gap={4}>
              <IconCornerDownRight size={14} />
              <Text size="xs" c="dimmed" fw={500}>
                {labels.reply}
              </Text>
            </Group>
          </UnstyledButton>
        )}
        {onEdit && !isEditing && c.canEdit && (
          <UnstyledButton onClick={() => setIsEditing(true)}>
            <Group gap={4}>
              <IconPencil size={14} />
              <Text size="xs" fw={500}>
                {labels.edit}
              </Text>
            </Group>
          </UnstyledButton>
        )}
        {onDelete && c.canDelete && (
          <UnstyledButton
            onClick={() =>
              modals.openConfirmModal({
                title: labels.deleteConfirm.title,
                children: <Text size="sm">{labels.deleteConfirm.message}</Text>,
                labels: {
                  confirm: labels.deleteConfirm.confirm,
                  cancel: labels.deleteConfirm.cancel,
                },
                confirmProps: { color: "red" },
                onConfirm: () => onDelete(c.id),
              })
            }
            disabled={deleting}
          >
            <Group gap={4}>
              <IconTrash size={14} />
              <Text size="xs" fw={500}>
                {labels.delete}
              </Text>
            </Group>
          </UnstyledButton>
        )}
      </Group>
      {isReplying && onReply && (
        <Box mb="xs">
          <CommentEditor
            labels={labels.form}
            onSubmit={(content) => {
              onReply(content, c.id);
              setIsReplying(false);
            }}
            onCancel={() => setIsReplying(false)}
            loading={replying}
          />
        </Box>
      )}
    </>
  );
};

const SiblingGroup = ({
  comments,
  ctx,
}: {
  comments: CommentNode[];
  ctx: ThreadContext;
}) => (
  <>
    {comments.map((c, i) => {
      const isLast = i === comments.length - 1;

      return (
        <Box key={c.id}>
          <Box style={{ display: "flex", minHeight: 40 }}>
            <Connector isLast={isLast} />
            <Box
              style={{ flex: 1, minWidth: 0, paddingTop: 4, paddingBottom: 4 }}
            >
              <Comment comment={c} ctx={ctx} />
            </Box>
          </Box>

          {/* Respostas: recuadas sob este comentário, com linhas de conexão
              entre irmãos */}
          {c.replies.length > 0 && (
            <Box style={{ display: "flex" }}>
              {/* Continua a linha vertical do pai se este não for o último
                  irmão */}
              {!isLast ? (
                <Box
                  w={CONNECTOR_WIDTH}
                  miw={CONNECTOR_WIDTH}
                  style={{ position: "relative" }}
                >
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
                <SiblingGroup comments={c.replies} ctx={ctx} />
              </Box>
            </Box>
          )}
        </Box>
      );
    })}
  </>
);

export const CommentThread = ({ comments, ...ctx }: CommentThreadProps) => {
  const tree = useMemo(() => buildTree(comments), [comments]);

  if (tree.length === 0) {
    return <Text c="dimmed">{ctx.labels.empty}</Text>;
  }

  return (
    <Stack gap={0}>
      {tree.map((c, i) => (
        <Box key={c.id}>
          {/* Comentário raiz (sem conector) */}
          <Box style={{ paddingTop: 4, paddingBottom: 4 }}>
            <Comment comment={c} ctx={ctx} />
          </Box>
          {c.replies.length > 0 && (
            <SiblingGroup comments={c.replies} ctx={ctx} />
          )}
          {i < tree.length - 1 && <Divider my="xs" />}
        </Box>
      ))}
    </Stack>
  );
};
