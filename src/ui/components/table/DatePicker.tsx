import { Stack, Text } from "@mantine/core";
import {
  DatePicker as MantineDatePicker,
  TimePicker,
} from "@mantine/dates";

import type { DatePickerMode } from "./types";

type PickerProps = {
  datetime: boolean;
  value: string;
  onChange: (value: string) => void;
};

type DatePickerProps = PickerProps & {
  datePickerMode: DatePickerMode;
};

const extractDate = (value: string): string | null =>
  value.split(" ")[0] || null;

const extractTime = (value: string): string =>
  value.split(" ")[1]?.slice(0, 5) ?? "00:00";

const SinglePicker = ({ datetime, value, onChange }: PickerProps) => {
  const date = value ? extractDate(value) : null;
  const time = datetime ? extractTime(value) : "00:00";

  const handleDateChange = (newDate: string | null) => {
    if (!newDate) return;
    onChange(datetime ? `${newDate} ${time}` : newDate);
  };

  const handleTimeChange = (newTime: string) => {
    if (date) onChange(`${date} ${newTime}`);
  };

  return (
    <Stack gap="xs">
      <MantineDatePicker value={date} onChange={handleDateChange} />
      {datetime && (
        <TimePicker
          label="Hora"
          value={time}
          onChange={handleTimeChange}
        />
      )}
    </Stack>
  );
};

const RangePicker = ({ datetime, value, onChange }: PickerProps) => {
  const parts = value.split(",");
  const from = parts[0] ?? "";
  const to = parts[1] ?? "";

  const dateFrom = from ? extractDate(from) : null;
  const dateTo = to ? extractDate(to) : null;
  const timeFrom = extractTime(from);
  const timeTo = to ? extractTime(to) : "23:59";

  const handleDateChange = (newDate: [string | null, string | null]) => {
    const [newFrom, newTo] = newDate;
    if (!newFrom) return;
    if (!newTo) {
      onChange(datetime ? `${newFrom} ${timeFrom},` : `${newFrom},`);
      return;
    }
    onChange(
      datetime
        ? `${newFrom} ${timeFrom},${newTo} ${timeTo}`
        : `${newFrom},${newTo}`
    );
  };

  const handleTimeFromChange = (newTime: string) => {
    if (dateFrom && dateTo) onChange(`${dateFrom} ${newTime},${dateTo} ${timeTo}`);
  };

  const handleTimeToChange = (newTime: string) => {
    if (dateFrom && dateTo) onChange(`${dateFrom} ${timeFrom},${dateTo} ${newTime}`);
  };

  return (
    <Stack gap="xs">
      <MantineDatePicker
        type="range"
        allowSingleDateInRange
        value={[dateFrom, dateTo]}
        onChange={handleDateChange}
      />
      {datetime && (
        <>
          <Text size="xs" fw={500}>Horários</Text>
          <TimePicker
            label="De"
            value={timeFrom}
            onChange={handleTimeFromChange}
          />
          <TimePicker
            label="Até"
            value={timeTo}
            onChange={handleTimeToChange}
          />
        </>
      )}
    </Stack>
  );
};

const DatePicker = ({
  datePickerMode,
  datetime,
  value,
  onChange,
}: DatePickerProps) => {
  if (datePickerMode === "single") {
    return <SinglePicker datetime={datetime} value={value} onChange={onChange} />;
  }

  return <RangePicker datetime={datetime} value={value} onChange={onChange} />;
};

export default DatePicker;
