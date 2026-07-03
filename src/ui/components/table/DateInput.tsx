import {
  Button,
  Group,
  Popover,
  SegmentedControl,
  Stack,
  TextInput,
} from "@mantine/core";
import { useCallback, useState } from "react";

import {
  toLocalDateString,
  toIsoDateString,
  localeDateFormat,
  localeDateTimeFormat,
} from "@/ui/utils/formatters";

import DatePicker from "./DatePicker";
import type { DatePickerMode } from "./types";

type DateInputProps = {
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
  datetime?: boolean;
  label?: string;
  className?: string;
};

const toLocale = (value: string, datetime: boolean): string => {
  if (!value) return "";

  const parts = value.split(",");

  if (parts.length === 2) {
    const from = parts[0] ? (toLocalDateString(parts[0], { datetime }) ?? parts[0]) : "";
    const to = parts[1] ? (toLocalDateString(parts[1], { datetime }) ?? parts[1]) : "";
    return `${from},${to}`;
  }

  return toLocalDateString(value, { datetime }) ?? value;
};

const getPlaceholder = (datetime: boolean, datePickerMode: DatePickerMode): string => {
  const base = (datetime ? localeDateTimeFormat : localeDateFormat).toLowerCase();
  return datePickerMode === "range" ? `${base},${base}` : base;
};

const normalize = (input: string, datetime: boolean): string | null => {
  const parts = input.split(",");

  if (parts.length === 2) {
    const from = toIsoDateString(parts[0]!, { datetime });
    const to = toIsoDateString(parts[1]!, { datetime });
    return from && to ? `${from},${to}` : null;
  }

  return toIsoDateString(input, { datetime });
};

const DateInput = ({
  value,
  onChange,
  compact = false,
  datetime = false,
  label,
  className,
}: DateInputProps) => {
  const [opened, setOpened] = useState(false);
  const [datePickerMode, setDatePickerMode] = useState<DatePickerMode>("single");
  const [date, setDate] = useState("");
  const [text, setText] = useState("");

  const displayValue = opened ? text : toLocale(value, datetime);
  const placeholder = getPlaceholder(datetime, datePickerMode);

  const handleOpen = useCallback(() => {
    setDatePickerMode(value.includes(",") ? "range" : "single");
    setDate(value);
    setText(toLocale(value, datetime));
    setOpened(true);
  }, [value, datetime]);

  const handleApply = useCallback(() => {
    if (date) {
      onChange(date);
    } else if (text) {
      const iso = normalize(text, datetime);
      if (!iso) return;
      onChange(iso);
    } else {
      onChange("");
    }

    setOpened(false);
    setDate("");
    setText("");
  }, [date, text, datetime, onChange]);

  const handleModeChange = useCallback((value: string) => {
    setDatePickerMode(value as DatePickerMode);
    setDate("");
    setText("");
  }, []);

  const handleManualInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setText(e.currentTarget.value);
      setDate("");
    },
    []
  );

  const handleDatePickerChange = useCallback(
    (value: string) => {
      setDate(value);
      setText(toLocale(value, datetime));
    },
    [datetime]
  );

  return (
    <Popover
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      shadow="md"
    >
      <Popover.Target>
        <TextInput
          value={displayValue}
          onClick={handleOpen}
          onChange={handleManualInputChange}
          placeholder={placeholder}
          label={compact ? undefined : label}
          variant={compact ? "unstyled" : "default"}
          size={compact ? "xs" : "sm"}
          {...(className && { className })}
        />
      </Popover.Target>

      <Popover.Dropdown style={{ maxHeight: "80vh", overflowY: "auto" }}>
        <Stack gap="xs">
          <SegmentedControl
            size="xs"
            value={datePickerMode}
            onChange={handleModeChange}
            data={[
              { value: "single", label: datetime ? "Data/hora única" : "Data única" },
              { value: "range", label: "Período" },
            ]}
          />

          <DatePicker
            datePickerMode={datePickerMode}
            datetime={datetime}
            value={date}
            onChange={handleDatePickerChange}
          />

          <Group justify="space-between">
            <Button
              size="xs"
              variant="subtle"
              color="red"
              onClick={() => { setDate(""); setText(""); }}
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
