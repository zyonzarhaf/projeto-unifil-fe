import { Button, Group, Textarea } from "@mantine/core";
import { useState } from "react";

type Props = {
  onSubmit: (conteudo: string) => void;
  loading: boolean;
  initialValue?: string;
  submitLabel?: string;
};

const ComentarioForm = ({ onSubmit, loading, initialValue = "", submitLabel = "Comentar" }: Props) => {
  const [text, setText] = useState(initialValue);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    if (!initialValue) setText("");
  };

  return (
    <>
      <Textarea
        placeholder="Escreva um comentário..."
        rows={3}
        value={text}
        onChange={(e) => setText(e.currentTarget.value)}
      />
      <Group justify="flex-end" mt="xs">
        <Button onClick={handleSubmit} loading={loading} disabled={!text.trim()}>
          {submitLabel}
        </Button>
      </Group>
    </>
  );
};

export default ComentarioForm;
