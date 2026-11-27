import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import utc from "dayjs/plugin/utc";

dayjs.extend(customParseFormat);
dayjs.extend(utc);

type MoneyOptions = Intl.NumberFormatOptions & {
  currency?: string;
  style?: string;
};

const getLocaleDateFormat = (): string => {
  const parts = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date(2000, 0, 2));

  return parts
    .map((p) => {
      switch (p.type) {
        case "day":
          return "DD";
        case "month":
          return "MM";
        case "year":
          return "YYYY";
        case "literal":
          return p.value;
        default:
          return "";
      }
    })
    .join("");
};

export const localeDateFormat = getLocaleDateFormat();
export const localeDateTimeFormat = `${localeDateFormat} HH:mm`;

/**
 * Converte uma string de data no formato locale ou ISO para ISO canônico.
 * Aceita apenas dois formatos de entrada (strict, sem fallback pra parse
 * livre):
 *
 * - Sem { datetime }: locale (ex: "15/03/2024") ou ISO (ex: "2024-03-15") →
 *   "YYYY-MM-DD"
 * - Com { datetime: true }: locale (ex: "15/03/2024 14:30") ou ISO (ex:
 *   "2024-03-15 14:30:00")
 *   → converte pra UTC → "YYYY-MM-DDTHH:mm:ss.000000Z"
 *
 * Retorna null se o input não bater com nenhum dos dois formatos aceitos.
 */
export const toIsoDateString = (
  input: string,
  { datetime = false } = {}
): string | null => {
  if (!input) return null;

  if (datetime) {
    const fromLocale = dayjs(input, localeDateTimeFormat, true);

    if (fromLocale.isValid())
      return fromLocale.utc().format("YYYY-MM-DD[T]HH:mm:ss[.000000Z]");

    const fromIso = dayjs(input, "YYYY-MM-DD HH:mm", true);

    return fromIso.isValid()
      ? fromIso.utc().format("YYYY-MM-DD[T]HH:mm:ss[.000000Z]")
      : null;
  }

  const fromLocale = dayjs(input, localeDateFormat, true);

  if (fromLocale.isValid()) return fromLocale.format("YYYY-MM-DD");

  const fromIso = dayjs(input, "YYYY-MM-DD", true);

  return fromIso.isValid() ? fromIso.format("YYYY-MM-DD") : null;
};

/**
 * Converte uma string ISO para formato de exibição no locale do usuário.
 *
 * - Sem { datetime }: parseia "YYYY-MM-DD" strict (literal, sem timezone) →
 *   exibe no locale
 * - Com { datetime: true }: parseia datetime ISO com timezone (ex:
 *   "2024-03-15T03:00:00Z"),
 *   converte pra hora local do usuário → exibe com data e hora
 *
 * Retorna null se o input for inválido.
 */
export const toLocalDateString = (
  input: string,
  { datetime = false } = {}
): string | null => {
  if (!input) return null;

  const date = datetime ? dayjs(input) : dayjs(input, "YYYY-MM-DD", true);

  return date.isValid()
    ? date.format(datetime ? localeDateTimeFormat : localeDateFormat)
    : null;
};

export const money = (
  value: number,
  { currency = "BRL", style = "currency", ...rest }: MoneyOptions = {}
): string =>
  new Intl.NumberFormat("pt-BR", { currency, style, ...rest }).format(value);

/**
 * Horas com fração em horas e minutos: 1.5 → "1h30", 2 → "2h", 0.25 → "15min".
 */
export const toHorasEMinutos = (horas: number): string => {
  const totalDeMinutos = Math.round(horas * 60);
  const h = Math.floor(totalDeMinutos / 60);
  const min = totalDeMinutos % 60;

  if (h === 0) return `${min}min`;

  return min === 0 ? `${h}h` : `${h}h${String(min).padStart(2, "0")}`;
};
