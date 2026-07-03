export type ColumnInput =
  | { type: "text" }
  | { type: "date" }
  | { type: "dateTime" }
  | { type: "number"; min?: number; max?: number }
  | { type: "select"; options: { value: string; label: string }[] };

export type ColumnMeta = {
  input?: ColumnInput;
  sortable?: boolean;
  align?: "left" | "right" | "center";
};

export type DatePickerMode = "single" | "range";
