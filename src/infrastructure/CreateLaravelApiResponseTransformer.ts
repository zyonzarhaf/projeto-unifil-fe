import type { ApiResponseTransformer, DomainMapper, Pagination } from "@/types";

type MetaSnakeCase = {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
};

type PaginatedCollection<T> = { data: T[]; meta: MetaSnakeCase };
type Collection<T> = { data: T[] };
type SingleResource<T> = { data: T };

type ApiResponse<T> = 
  | T 
  | Collection<T> 
  | PaginatedCollection<T> 
  | SingleResource<T>;

const toPagination = (meta: MetaSnakeCase): Pagination => ({
  page: meta.current_page,
  lastPage: meta.last_page,
  perPage: meta.per_page,
  total: meta.total,
});

const isPaginatedCollection = <T>(
  data: ApiResponse<T>
): data is PaginatedCollection<T> =>
  typeof data === "object" 
    && data !== null 
    && "data" in data 
    && Array.isArray(data.data)
    && "meta" in data;

const isCollection = <T>(
  data: ApiResponse<T>
): data is Collection<T> =>
  typeof data === "object" 
    && data !== null 
    && "data" in data 
    && Array.isArray(data.data) 
    && !("meta" in data);

const isSingleResource = <T>(
  data: ApiResponse<T>
): data is SingleResource<T> =>
  typeof data === "object"
    && data !== null
    && "data" in data
    && !Array.isArray(data.data)
    && !("meta" in data);

const CreateLaravelApiResponseTransformer = <TDto, TDomain>(
  mapper: DomainMapper<TDto, TDomain>
): ApiResponseTransformer<TDomain> => ({
  transformApiResponse(apiResponse) {
    const data = apiResponse as ApiResponse<TDto>;

    if (isPaginatedCollection(data)) {
      return {
        items: mapper.toDomainCollection(data.data),
        pagination: toPagination(data.meta),
      };
    }

    if (isCollection(data)) {
      return { items: mapper.toDomainCollection(data.data) };
    }

    if (isSingleResource(data)) {
      return { items: [mapper.toDomain(data.data)] };
    }

    if (Array.isArray(data)) {
      return { items: mapper.toDomainCollection(data) };
    }

    return { items: [mapper.toDomain(data)] };
  },
});

export default CreateLaravelApiResponseTransformer;
