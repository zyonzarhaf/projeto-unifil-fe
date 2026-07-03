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
