import { createParser } from "nuqs";

type SortValue = { sortBy: string; sortOrder: string } | null;

export const parseAsSort = createParser<SortValue>({
  parse: (queryValue): SortValue => {
    if (!queryValue) return null;
    const isDesc = queryValue.startsWith("-");
    const sortBy = isDesc ? queryValue.slice(1) : queryValue;
    const searchPattern = /_([a-zA-Z])/g;
    const replacerFn = (_: string, g1: string) => g1.toUpperCase();
    const camelSortBy = sortBy.replace(searchPattern, replacerFn).toLowerCase();
    return { sortBy: camelSortBy, sortOrder: isDesc ? "desc" : "asc" };
  },
  serialize: (value): string => {
    if (!value) return "";
    const { sortBy, sortOrder } = value;
    const searchPattern = /([a-z])([A-Z])/g;
    const replacementPattern = "$1_$2";
    const snakeSortBy = sortBy
      .replace(searchPattern, replacementPattern)
      .toLowerCase();
    return sortOrder === "desc" ? `-${snakeSortBy}` : snakeSortBy;
  },
});

export const parseAsSnakeString = createParser<string | null>({
  parse: (queryValue): string | null => {
    if (!queryValue) return null;
    const searchPattern = /_([a-zA-Z])/g;
    const replacerFn = (_: string, g1: string) => g1.toUpperCase();
    return queryValue.replace(searchPattern, replacerFn).toLowerCase();
  },
  serialize: (value): string => {
    if (!value) return "";
    const searchPattern = /([a-z])([A-Z])/g;
    const replacementPattern = "$1_$2";
    return value.replace(searchPattern, replacementPattern).toLowerCase();
  },
});

export const parseAsRowSelection = createParser<Record<string, boolean>>({
  parse: (queryValue): Record<string, boolean> => {
    if (!queryValue) return {};
    return Object.fromEntries(
      queryValue.split(",").filter(Boolean).map((id) => [id, true]),
    );
  },
  serialize: (value): string => {
    if (!value) return "";
    return Object.entries(value)
      .filter(([, selected]) => selected)
      .map(([id]) => id)
      .join(",");
  },
});
