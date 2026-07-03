import {
  ActionIcon,
  Button,
  Group,
  Popover,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { IconCalendar, IconX } from "@tabler/icons-react";
import { useCallback, useState } from "react";

import {
  isoDateStringToLocalDateString,
  localDateInputToIsoDateString,
  localDatetimeToUtcIsoString,
} from "@/ui/utils/formatters";

import DatePicker from "./DatePicker";

type DateFilterMode = "single" | "range";

type DateInputProps = {
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
  datetime?: boolean;
  placeholder?: string;
  label?: string;
  className?: string;
};

// ─── Display ─────────────────────────────────────────────────────────────────

const toDisplayValue = (value: string, datetime: boolean): string => {
  if (!value) return "";

  const format = datetime ? "DD/MM/YYYY HH:mm" : "DD/MM/YYYY";
  const parts = value.split(",");

  if (parts.length === 2) {
    const from = isoDateStringToLocalDateString(parts[0]!, format, { datetime });
    const to = isoDateStringToLocalDateString(parts[1]!, format, { datetime });
    return `${from} – ${to}`;
  }

  return isoDateStringToLocalDateString(value, format, { datetime }) ?? value;
};

// ─── Manual input parsing ────────────────────────────────────────────────────

const parseManualInput = (input: string, datetime: boolean): string | null => {
  if (datetime) return localDatetimeToUtcIsoString(input);
  return localDateInputToIsoDateString(input);
};

// ─── Draft → final value conversion ─────────────────────────────────────────

const convertDraftToFinalValue = (draft: string, datetime: boolean): string | null => {
  if (!datetime) return draft;

  const parts = draft.split(",");

  if (parts.length === 2) {
    const utcFrom = localDatetimeToUtcIsoString(parts[0]!);
    const utcTo = localDatetimeToUtcIsoString(parts[1]!);
    return utcFrom && utcTo ? `${utcFrom},${utcTo}` : null;
  }

  return localDatetimeToUtcIsoString(draft);
};

// ─── Component ───────────────────────────────────────────────────────────────

const DateInput = ({
  value,
  onChange,
  compact = false,
  datetime = false,
  placeholder,
  label,
  className,
}: DateInputProps) => {
  const [opened, setOpened] = useState(false);
  const [mode, setMode] = useState<DateFilterMode>("single");
  const [draftValue, setDraftValue] = useState("");
  const [manualInput, setManualInput] = useState("");

  const displayValue = toDisplayValue(value, datetime);
  const defaultPlaceholder = datetime ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa";

  const handleOpen = useCallback(() => {
    setDraftValue("");
    setManualInput("");
    setOpened(true);
  }, []);

  const handleApply = useCallback(() => {
    if (manualInput) {
      const parsed = parseManualInput(manualInput, datetime);
      if (!parsed) return;
      onChange(parsed);
    } else if (draftValue) {
      const final = convertDraftToFinalValue(draftValue, datetime);
      if (!final) return;
      onChange(final);
    } else {
      return;
    }

    setOpened(false);
    setDraftValue("");
    setManualInput("");
  }, [manualInput, draftValue, datetime, onChange]);

  const handleClear = useCallback(() => {
    onChange("");
    setOpened(false);
    setDraftValue("");
    setManualInput("");
  }, [onChange]);

  return (
    <Popover
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      shadow="md"
      trapFocus
    >
      <Popover.Target>
        <TextInput
          value={displayValue}
          readOnly
          onClick={handleOpen}
          placeholder={placeholder ?? defaultPlaceholder}
          label={compact ? undefined : label}
          variant={compact ? "unstyled" : "default"}
          size={compact ? "xs" : "sm"}
          {...(className && { className })}
          rightSection={
            value ? (
              <ActionIcon
                size="xs"
                variant="subtle"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                aria-label="Limpar data"
              >
                <IconX size={14} />
              </ActionIcon>
            ) : (
              <IconCalendar size={14} opacity={0.5} />
            )
          }
        />
      </Popover.Target>

      <Popover.Dropdown>
        <Stack gap="xs">
          <SegmentedControl
            size="xs"
            value={mode}
            onChange={(val) => { setMode(val as DateFilterMode); setDraftValue(""); }}
            data={[
              { value: "single", label: datetime ? "Data/hora única" : "Data única" },
              { value: "range", label: "Período" },
            ]}
          />

          <DatePicker
            datePickerMode={mode}
            datetime={datetime}
            onChange={setDraftValue}
          />

          <Text size="xs" c="dimmed">
            Ou digite manualmente:
          </Text>

          <TextInput
            size="xs"
            placeholder={defaultPlaceholder}
            value={manualInput}
            onChange={(e) => setManualInput(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleApply();
            }}
          />

          <Group justify="space-between">
            <Button
              size="xs"
              variant="subtle"
              color="red"
              onClick={handleClear}
            >
              Limpar
            </Button>
            <Button size="xs" onClick={handleApply}>
              Aplicar
            </Button>
          </Group>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
};

export default DateInput;
