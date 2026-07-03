import { Popover, Stack, TextInput } from "@mantine/core";
import {
  DatePicker as MantineDatePicker,
  TimePicker,
} from "@mantine/dates";
import { useCallback, useState } from "react";

import {
  toLocalDateString,
  toIsoDateString,
  localeDateFormat,
  localeDateTimeFormat,
} from "@/ui/utils/formatters";

type DateInputProps = {
  value?: string | undefined;
  onChange: (value: string) => void;
  datetime?: boolean | undefined;
  label?: string | undefined;
  description?: string | undefined;
  required?: boolean | undefined;
  error?: string | undefined;
};

const extractDate = (value: string): string | null =>
  value.split(" ")[0] || null;

const extractTime = (value: string): string =>
  value.split(" ")[1]?.slice(0, 5) ?? "00:00";

const DateInput = ({
  value,
  onChange,
  datetime = false,
  label,
  description,
  required,
  error,
}: DateInputProps) => {
  const [opened, setOpened] = useState(false);

  const val = value ?? "";

  const displayValue = val
    ? (toLocalDateString(val, { datetime }) ?? val)
    : "";

  const placeholder = (datetime ? localeDateTimeFormat : localeDateFormat).toLowerCase();

  const pickerValue = val ? extractDate(val) : null;
  const timeValue = datetime ? extractTime(val) : "00:00";

  const handleDateChange = useCallback(
    (newDate: string | null) => {
      if (!newDate) return;
      const iso = datetime
        ? toIsoDateString(`${newDate} ${timeValue}`, { datetime: true })
        : toIsoDateString(newDate);
      if (iso) onChange(iso);
      if (!datetime) setOpened(false);
    },
    [datetime, timeValue, onChange]
  );

  const handleTimeChange = useCallback(
    (newTime: string) => {
      if (!pickerValue) return;
      const iso = toIsoDateString(`${pickerValue} ${newTime}`, { datetime: true });
      if (iso) onChange(iso);
    },
    [pickerValue, onChange]
  );

  const handleManualInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const text = e.currentTarget.value;
      const iso = toIsoDateString(text, { datetime });
      if (iso) onChange(iso);
    },
    [datetime, onChange]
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
          onClick={() => setOpened(true)}
          onChange={handleManualInput}
          placeholder={placeholder}
          label={label}
          description={description}
          error={error}
          {...(required != null && { required })}
        />
      </Popover.Target>

      <Popover.Dropdown>
        <Stack gap="xs">
          <MantineDatePicker value={pickerValue} onChange={handleDateChange} />
          {datetime && (
            <TimePicker
              label="Hora"
              value={timeValue}
              onChange={handleTimeChange}
            />
          )}
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
};

export default DateInput;
