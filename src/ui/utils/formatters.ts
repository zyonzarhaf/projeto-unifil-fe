import { DateTime } from "luxon";

type LocalDateStringToIsoDateStringOptions = {
  datetime?: boolean;
};

export const localDateStringToIsoDateString = (
  localDateString: string,
  options: LocalDateStringToIsoDateStringOptions = {}
): string => {
  const { datetime } = options;
  const format = datetime ? 'yyyy-MM-dd"T"HH:mm' : "yyyy-MM-dd";
  const localDate = DateTime.fromFormat(localDateString, format);

  if (!localDate.isValid) {
    throw new Error(
      `Formato inv\u00e1lido de data local: ${localDate.invalidReason || "Erro desconhecido"}`
    );
  }

  return localDate.toUTC().toISO() as string;
};

export const isoDateStringToLocalDateString = (
  isoDateString: string,
  format: string
): string => {
  const isoDate = DateTime.fromISO(isoDateString, { zone: "utc" });

  if (!isoDate.isValid) {
    throw new Error(
      `Formato inv\u00e1lido de data ISO: ${isoDate.invalidReason || "Erro desconhecido"}`
    );
  }

  try {
    return isoDate.toFormat(format);
  } catch {
    throw new Error("Formato inv\u00e1lido de data local");
  }
};
