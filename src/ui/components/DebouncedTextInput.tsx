import { TextInput, type TextInputProps } from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import { useEffect, useState } from "react";

type DebouncedTextInputProps = Omit<TextInputProps, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
  delay?: number;
};

export const DebouncedTextInput = ({
  value,
  onChange,
  delay = 500,
  ...props
}: DebouncedTextInputProps) => {
  const [draft, setDraft] = useState(value);
  const debouncedOnChange = useDebouncedCallback(onChange, delay);

  useEffect(() => setDraft(value), [value]);

  return (
    <TextInput
      {...props}
      value={draft}
      onChange={(e) => {
        setDraft(e.currentTarget.value);
        debouncedOnChange(e.currentTarget.value);
      }}
    />
  );
};
