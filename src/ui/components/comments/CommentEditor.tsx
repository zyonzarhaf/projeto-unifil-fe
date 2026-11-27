import { Button, Group, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";

import type { CommentEditorLabels } from "./types";

type CommentEditorProps = {
  labels: CommentEditorLabels;
  onSubmit: (content: string) => void;
  loading?: boolean | undefined;
  initialValue?: string | undefined;
};

export const CommentEditor = ({
  labels,
  onSubmit,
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

  return (
    <>
      <Textarea
        placeholder={labels.placeholder}
        rows={3}
        {...form.getInputProps("content")}
      />
      <Group justify="flex-end" mt="xs">
        <Button onClick={submit} loading={loading} disabled={!content}>
          {labels.submit}
        </Button>
      </Group>
    </>
  );
};
