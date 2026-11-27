import { Button, Group, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";

import type { CommentEditorLabels } from "./types";

type CommentEditorProps = {
  labels: CommentEditorLabels;
  onSubmit: (content: string) => void;
  // Fecha o editor, descartando o texto digitado
  onCancel: () => void;
  loading?: boolean | undefined;
  initialValue?: string | undefined;
};

export const CommentEditor = ({
  labels,
  onSubmit,
  onCancel,
  loading = false,
  initialValue = "",
}: CommentEditorProps) => {
  const form = useForm({ initialValues: { content: initialValue } });

  const content = form.values.content.trim();

  const submit = () => {
    if (!content) return;

    onSubmit(content);
    if (!initialValue) form.reset();
  };

  const cancel = () => {
    form.reset();
    onCancel();
  };

  return (
    <>
      <Textarea
        placeholder={labels.placeholder}
        rows={3}
        autoFocus
        {...form.getInputProps("content")}
      />
      <Group justify="flex-end" mt="xs">
        <Button variant="light" onClick={cancel} disabled={loading}>
          {labels.cancel}
        </Button>
        <Button onClick={submit} loading={loading} disabled={!content}>
          {labels.submit}
        </Button>
      </Group>
    </>
  );
};
