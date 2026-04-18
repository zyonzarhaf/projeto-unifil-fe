import type { QueryResult } from "@/types";

export const getFirst = <T>(query: QueryResult<T>): T | undefined =>
  query.data?.items[0];

export const getItems = <T>(query: QueryResult<T>): T[] =>
  query.data?.items ?? [];
