# Infrastructure Layer Rule

Instructions for creating or modifying infrastructure artifacts: ResponseDtos, CreationDtos, CreationForms, Mappers, Axios Repositories, and supporting files (api-client, CreateLaravelApiResponseTransformer, API routes).

## Location

- Shared infrastructure: `src/infrastructure/`
- Feature-specific infrastructure: `src/features/<feature-name>/infrastructure/`

Use the shared location for entities referenced across multiple features. Use the feature location for entities that belong exclusively to a feature.

## File Structure

Each entity produces up to 5 files. For an entity named `MeuTipo`:

```
infrastructure/
├── MeuTipoResponseDto.ts
├── MeuTipoCreationDto.ts
├── MeuTipoCreationForm.ts
├── MeuTipoMapper.ts
├── AxiosMeuTipoRepository.ts
└── index.ts
```

---

## Step-by-Step: Creating Infrastructure for a New Entity

### 1. ResponseDto

The ResponseDto mirrors the JSON shape returned by the Laravel API. Field names use `snake_case` to match the API response exactly.

File: `<EntityName>ResponseDto.ts`

```ts
export type MeuTipoResponseDto = {
  id: number;
  descricao: string | null;
  campo_composto: string | null;
};
```

Rules:
- `export type` with named export. Name = `<EntityName>ResponseDto`.
- Field names in `snake_case` — they match the API JSON keys verbatim.
- `id: number` is always the first field.
- Nullable fields use `| null`.
- Nested related entities reference their own ResponseDto type:
  ```ts
  metodologia: MetodologiaResponseDto | null;
  ```
- Optional collections (arrays the API may omit entirely) use `?:` syntax:
  ```ts
  tarefas?: TarefaResponseDto[];
  ```
- Inline nested objects (small, non-standalone entities) are typed inline:
  ```ts
  usuario: { id: number; nome: string; email: string } | null;
  ```
- Circular dependencies use stub DTO types at the top of the file:
  ```ts
  // Stub DTO type to avoid circular dependency
  type ProjetoDto = { id: number };
  ```

Import conventions:
- Within the same `infrastructure/` directory → relative imports.
- From shared infrastructure into a feature → `@/infrastructure`.
- From another feature's infrastructure → `@/features/<feature>/infrastructure`.
- From shared types → `@/types`.

### 2. CreationDto

The CreationDto defines the shape sent TO the API when creating/updating. Field names use `snake_case`.

File: `<EntityName>CreationDto.ts`

```ts
export type MeuTipoCreationDto = {
  descricao: string;
  campo_composto?: string | null | undefined;
  related_entity_id?: number | null | undefined;
};
```

Rules:
- No `id` field (the server generates it).
- Required fields are non-optional with their base type (e.g., `nome: string`).
- Optional fields use `?: type | null | undefined`. This is NOT the same issue as domain layer optional collections. The triple union is intentional here because these types represent data going TO the API, and with `exactOptionalPropertyTypes` enabled, `?:` alone does not allow explicitly assigning `undefined` to the property. The three states are: absent (don't send the field), `null` (explicitly clear the value on the server), or a real value. The `| undefined` is needed so code can do `form.field = undefined` (e.g., when resetting a form field).
- Foreign keys are flattened to `<related_entity>_id: number` (not nested objects).
- Array foreign keys use `<related_entity>_ids?: number[] | undefined`.

### 3. CreationForm

The CreationForm is the camelCase mirror of the CreationDto. It represents the form data shape used in the UI before being mapped to the CreationDto.

File: `<EntityName>CreationForm.ts`

```ts
export type MeuTipoCreationForm = {
  descricao: string;
  campoComposto?: string | null | undefined;
  relatedEntityId?: number | null | undefined;
};
```

Rules:
- Exact same fields as CreationDto but in `camelCase`.
- Same optionality and nullability rules as CreationDto.

### 4. Mapper

The Mapper is a plain object literal (not a class) with three methods that handle all data transformations for the entity.

File: `<EntityName>Mapper.ts`

```ts
import type { MeuTipo } from "@/domain-model";

import type { MeuTipoCreationDto } from "./MeuTipoCreationDto";
import type { MeuTipoCreationForm } from "./MeuTipoCreationForm";
import type { MeuTipoResponseDto } from "./MeuTipoResponseDto";

const MeuTipoMapper = {
  toMeuTipo: (dto: MeuTipoResponseDto): MeuTipo => ({
    id: dto.id,
    descricao: dto.descricao,
    campoComposto: dto.campo_composto,
  }),

  toMeuTipoCollection: (dtos: MeuTipoResponseDto[]): MeuTipo[] =>
    dtos.map((dto) => MeuTipoMapper.toMeuTipo(dto)),

  toMeuTipoCreationDto: (form: MeuTipoCreationForm): MeuTipoCreationDto => ({
    descricao: form.descricao,
    campo_composto: form.campoComposto,
  }),
};

export default MeuTipoMapper;
```

Rules:
- Declared as `const <EntityName>Mapper = { ... }` with `export default`.
- Three methods:
  - `to<EntityName>(dto): DomainType` — maps a single ResponseDto → domain type. Converts `snake_case` → `camelCase`.
  - `to<EntityName>Collection(dtos): DomainType[]` — maps an array using `.map()` calling the single mapper.
  - `to<EntityName>CreationDto(form): CreationDto` — maps a CreationForm → CreationDto. Converts `camelCase` → `snake_case`.

Mapping nested related entities:
- Nullable single relations use ternary with the related mapper:
  ```ts
  metodologia: dto.metodologia
    ? MetodologiaMapper.toMetodologia(dto.metodologia)
    : null,
  ```
- Required array relations (always present) use the collection mapper with fallback:
  ```ts
  tarefas: dto.tarefas
    ? TarefaMapper.toTarefaCollection(dto.tarefas)
    : [],
  ```
- Optional collections (may be absent from API response) — two patterns depending on whether items need transformation:

  Pattern A — items are already the right shape (e.g., simple `{ id: number }` stubs), use conditional spread to keep the property absent when the DTO field is missing:
  ```ts
  ...(dto.etapas && { etapas: dto.etapas }),
  ```

  Pattern B — items need to be transformed through another mapper. The conditional spread can't easily wrap a mapper call, so use a ternary that returns `undefined` (which, combined with `?:` on the domain type, means the property is omitted from the object):
  ```ts
  comentarios: dto.comentarios
    ? ComentarioMapper.toComentarioCollection(dto.comentarios)
    : undefined,
  ```

Import conventions for Mappers:
- Domain type: `import type { MeuTipo } from "@/domain-model"` (shared) or `import type { MeuTipo } from "../domain-model"` (feature-level).
- Related mappers from the same directory: value import (not `import type`), e.g., `import StatusMapper from "./StatusMapper"`.
- Related mappers from other features: `import ProjetoMapper from "@/features/projetos/infrastructure/ProjetoMapper"` (direct file import, not barrel).
- Related mappers from shared infrastructure into a feature: `import { StatusMapper, MetodologiaMapper } from "@/infrastructure"` (barrel import).

### 5. Axios Repository

The Axios Repository is a factory function that implements the application-layer Repository type using `apiClient` and an `ApiResponseTransformer`.

File: `Axios<EntityName>Repository.ts`

For shared entities:
```ts
import type { MeuTipoRepository } from "@/application-services/MeuTipoRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { MeuTipo } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosMeuTipoRepository = (
  apiResponseTransformer: ApiResponseTransformer<MeuTipo>
): MeuTipoRepository => ({
  createMeuTipo: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.MEUS_TIPOS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },

  deleteMeuTipoById: async (id) => {
    await apiClient.delete(`${API_ROUTES.MEUS_TIPOS}/${id}`);
  },

  findMeusTipos: async (params = {}) => {
    const { data } = await apiClient.get(API_ROUTES.MEUS_TIPOS, { params });
    return apiResponseTransformer.transformApiResponse(data);
  },

  getMeuTipoById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.MEUS_TIPOS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },

  updateMeuTipoById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.MEUS_TIPOS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
});

export default AxiosMeuTipoRepository;
```

For feature-level entities, imports change:
```ts
import type { MeuTipoRepository } from "../application-services";
import type { MeuTipo } from "../domain-model";
```
And `apiClient` still comes from `@/infrastructure`.

Rules:
- Factory function that takes an `ApiResponseTransformer<DomainType>` and returns the Repository type.
- Five standard CRUD methods: `create`, `deleteById`, `find` (list), `getById`, `updateById`.
- Method naming: `create<Entity>`, `delete<Entity>ById`, `find<Entities>`, `get<Entity>ById`, `update<Entity>ById`.
- `find` accepts `params = {}` for query parameters (pagination, filters).
- `delete` does NOT return data — just `await apiClient.delete(...)`.
- All other methods call `apiResponseTransformer.transformApiResponse(data)` on the response.
- `export default`.

### 6. API Route

When creating a new entity, add its route to `src/config/api-routes.ts`:

```ts
MEUS_TIPOS: '/meus-tipos',
```

Rules:
- Key: `SCREAMING_SNAKE_CASE` plural form.
- Value: `kebab-case` plural form, prefixed with `/`.
- Place alphabetically within the Resources section.

### 7. Update the barrel file

Add all new exports to `index.ts` in the same `infrastructure/` directory.

Shared `src/infrastructure/index.ts` structure:
- JSDoc comment block at the top.
- Type exports first (`export type { ... }`), grouped by entity (CreationForm, CreationDto, ResponseDto), sorted alphabetically.
- Then value exports (`export { default as ... }`), sorted alphabetically.

```ts
// Types
export type { MeuTipoCreationForm } from "./MeuTipoCreationForm";
export type { MeuTipoCreationDto } from "./MeuTipoCreationDto";
export type { MeuTipoResponseDto } from "./MeuTipoResponseDto";

// Values
export { default as AxiosMeuTipoRepository } from "./AxiosMeuTipoRepository";
export { default as MeuTipoMapper } from "./MeuTipoMapper";
```

Feature-level `index.ts` — same pattern, no JSDoc comment:
```ts
export type { MeuTipoResponseDto } from "./MeuTipoResponseDto";
export type { MeuTipoCreationDto } from "./MeuTipoCreationDto";
export type { MeuTipoCreationForm } from "./MeuTipoCreationForm";
export { default as MeuTipoMapper } from "./MeuTipoMapper";
export { default as AxiosMeuTipoRepository } from "./AxiosMeuTipoRepository";
```

---

## How the Mapper Plugs into CreateLaravelApiResponseTransformer

The Mapper's `to<Entity>` and `to<Entity>Collection` methods are not only used directly — they also serve as the `DomainMapper` that `CreateLaravelApiResponseTransformer` requires. This is the bridge between the infrastructure and application layers.

`CreateLaravelApiResponseTransformer` expects a `DomainMapper<TDto, TDomain>`:
```ts
type DomainMapper<TDto, TDomain> = {
  toDomain: (dto: TDto) => TDomain;
  toDomainCollection: (dtos: TDto[]) => TDomain[];
};
```

`DomainMapper` is defined in `src/types.ts` alongside `ApiResponseTransformer` — it's part of the general transformer contract, not specific to any backend.

When wiring a service in `DIContainerContext`, the Mapper's methods are passed directly:
```ts
CreateLaravelApiResponseTransformer({
  toDomain: MeuTipoMapper.toMeuTipo,
  toDomainCollection: MeuTipoMapper.toMeuTipoCollection,
})
```

This produces an `ApiResponseTransformer<MeuTipo>`, which is then injected into the Axios Repository:
```ts
AxiosMeuTipoRepository(
  CreateLaravelApiResponseTransformer({
    toDomain: MeuTipoMapper.toMeuTipo,
    toDomainCollection: MeuTipoMapper.toMeuTipoCollection,
  })
)
```

The full data flow:
```
API Response (JSON)
  → apiClient (Axios) returns { data }
  → AxiosRepository calls apiResponseTransformer.transformApiResponse(data)
  → CreateLaravelApiResponseTransformer detects response shape (paginated / collection / single)
    and delegates to the Mapper's toDomain / toDomainCollection
  → Mapper converts snake_case ResponseDto → camelCase domain type
  → CanonicalResponse<DomainType> is returned: { items: T[], pagination?: Pagination }
```

This means every Mapper MUST have its `to<Entity>` and `to<Entity>Collection` methods compatible with the `DomainMapper` contract. The method signatures must be:
- `to<Entity>(dto: <Entity>ResponseDto): <DomainType>`
- `to<Entity>Collection(dtos: <Entity>ResponseDto[]): <DomainType>[]`

---

## Supporting Infrastructure Files (reference only — do not recreate)

These files already exist and should NOT be recreated. They are documented here for context.

### api-client (`src/infrastructure/api-client.ts`)
- Axios instance with base URL from `VITE_API_BASE` env var.
- Default headers: JSON content type, no-cache.
- `withCredentials: true` and `withXSRFToken: true` for CSRF.
- Response interceptor normalizes errors into a `CustomError` shape with `status`, `message`, `validation`, and `originalError`.

### CreateLaravelApiResponseTransformer (`src/infrastructure/CreateLaravelApiResponseTransformer.ts`)
- Function that takes a `DomainMapper<TDto, TDomain>` and returns an `ApiResponseTransformer<TDomain>`.
- Handles three Laravel response shapes: paginated (`{ data, meta }`), collection (`{ data }`), and single resource.
- Normalizes all into `CanonicalResponse<T>` with `items: T[]` and optional `pagination`.

### Shared Types (`src/types.ts`)
- `CanonicalResponse<T>`: `{ items: T[]; pagination?: Pagination }`.
- `Pagination`: `{ page, lastPage, perPage, total }`.
- `ApiResponseTransformer<T>`: type with `transformApiResponse(apiResponse: unknown): CanonicalResponse<T>`. `CanonicalResponse` is baked into the type — all transformers must return this shape.
- `DomainMapper<TDto, TDomain>`: type with `toDomain` and `toDomainCollection` methods. Shared input contract for any transformer creator function.

---

## Naming Convention Summary

| Artifact | Casing | Example |
|---|---|---|
| ResponseDto fields | `snake_case` | `metodologia_id`, `data_inicio` |
| CreationDto fields | `snake_case` | `projeto_id`, `status_id` |
| CreationForm fields | `camelCase` | `projetoId`, `statusId` |
| Domain type fields | `camelCase` | `metodologia`, `dataInicio` |
| Foreign keys (CreationDto) | `<entity>_id` | `projeto_id`, `status_id` |
| Foreign keys (CreationForm) | `<entity>Id` | `projetoId`, `statusId` |
| API route key | `SCREAMING_SNAKE_CASE` | `PROJETOS` |
| API route value | `kebab-case` | `/projetos` |

## Modifying Existing Infrastructure

1. Adding a field: update ResponseDto, CreationDto, CreationForm, and Mapper (all four) consistently.
2. Adding a relationship: add the ResponseDto reference, the `_id` foreign key to CreationDto/CreationForm, and the mapper logic with null-safe ternary.
3. If the new relationship's Mapper is in another feature, import it directly by file path (not barrel) to avoid circular barrel imports.
