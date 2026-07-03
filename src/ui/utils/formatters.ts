import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import utc from "dayjs/plugin/utc";

dayjs.extend(customParseFormat);
dayjs.extend(utc);

type MoneyOptions = Intl.NumberFormatOptions & {
  currency?: string;
  style?: string;
};

/** Converte "DD/MM/YYYY" (input do usuário) para "YYYY-MM-DD" (ISO date). Retorna null se inválido. */
export const localDateInputToIsoDateString = (
  input: string
): string | null => {
  const date = dayjs(input, "DD/MM/YYYY", true);
  return date.isValid() ? date.format("YYYY-MM-DD") : null;
};

/** Converte datetime local para ISO UTC (ex: "2024-03-15T17:30:00.000000Z"). Aceita formatos ISO e "DD/MM/YYYY HH:mm". Retorna null se inválido. */
export const localDatetimeToUtcIsoString = (
  localDatetime: string
): string | null => {
  const strict = dayjs(localDatetime, "DD/MM/YYYY HH:mm", true);
  const date = strict.isValid() ? strict : dayjs(localDatetime);
  return date.isValid() ? date.utc().format("YYYY-MM-DD[T]HH:mm:ss[.000000Z]") : null;
};

/** Converte uma string ISO (date ou datetime) para formato de exibição. Retorna null se inválido. */
export const isoDateStringToLocalDateString = (
  isoDateString: string,
  format: string,
  { datetime = false } = {}
): string | null => {
  const date = datetime
    ? dayjs(isoDateString)
    : dayjs(isoDateString, "YYYY-MM-DD", true);
  return date.isValid() ? date.format(format) : null;
};

export const money = (
  value: number,
  { currency = "BRL", style = "currency", ...rest }: MoneyOptions = {}
): string =>
  new Intl.NumberFormat("pt-BR", { currency, style, ...rest }).format(value);

/** Identity for YYYY-MM-DD strings from date inputs. Returns the value as-is or null if empty. */
export const localDateStringToIsoDateString = (
  value: string
): string | null => {
  if (!value) return null;
  return value;
};
