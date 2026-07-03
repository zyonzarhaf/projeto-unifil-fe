import {
  DatePicker as MantineDatePicker,
  InlineDateTimePicker,
} from "@mantine/dates";

type DatePickerMode = "single" | "range";

type PickerProps = {
  datetime: boolean;
  onChange: (value: string) => void;
};

type DatePickerProps = PickerProps & {
  datePickerMode: DatePickerMode;
};

const SinglePicker = ({ datetime, onChange }: PickerProps) => {
  const handleChange = (value: string | null) => {
    if (value) onChange(value);
  };

  return datetime
    ? <InlineDateTimePicker onChange={handleChange} />
    : <MantineDatePicker onChange={handleChange} />;
};

const RangePicker = ({ datetime, onChange }: PickerProps) => {
  const handleChange = (value: [string | null, string | null]) => {
    const [from, to] = value;
    if (from && to) onChange(`${from},${to}`);
  };

  return datetime
    ? <InlineDateTimePicker type="range" allowSingleDateInRange onChange={handleChange} />
    : <MantineDatePicker type="range" allowSingleDateInRange onChange={handleChange} />;
};

const DatePicker = ({ datePickerMode, datetime, onChange }: DatePickerProps) => {
  if (datePickerMode === "single") {
    return <SinglePicker datetime={datetime} onChange={onChange} />;
  }

  return <RangePicker datetime={datetime} onChange={onChange} />;
};

export default DatePicker;
