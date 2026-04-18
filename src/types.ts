// Canonical response

export type Pagination = {
  page: number;
  lastPage: number;
  total: number;
  perPage: number;
};

export type CanonicalResponse<T> = {
  items: T[];
  pagination?: Pagination;
};

// API response transformer

export type DomainMapper<TDto, TDomain> = {
  toDomain: (dto: TDto) => TDomain;
  toDomainCollection: (dtos: TDto[]) => TDomain[];
};

export type ApiResponseTransformer<T> = {
  transformApiResponse(apiResponse: unknown): CanonicalResponse<T>;
};

// Query

export type QueryResult<T> = {
  data: CanonicalResponse<T> | undefined;
  isError: boolean;
  isPending: boolean;
};

// Utils

export type Pair<T> = [T, T];

export type HomogenousTuple<T, N extends number, Acc extends T[] = []> = Acc["length"] extends N
  ? Acc
  : HomogenousTuple<T, N, [...Acc, T]>;
