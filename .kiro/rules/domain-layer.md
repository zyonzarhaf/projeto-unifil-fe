# Domain Layer Rule

Instructions for creating or modifying domain model types.

## Location

- Shared domain types: `src/domain-model/`
- Feature-specific domain types: `src/features/<feature-name>/domain-model/`

Use the shared location for types that are referenced across multiple features (e.g., `Status`, `Metodologia`, `Papel`). Use the feature location for types that belong exclusively to a feature (e.g., `Projeto` inside `features/projetos`, `Tarefa` inside `features/tarefas`).

## File Structure

Each domain type lives in its own file named after the type in PascalCase:

```
domain-model/
├── MeuTipo.ts
└── index.ts
```

## Step-by-Step: Creating a New Domain Type

### 1. Define the type file

Create `<TypeName>.ts` inside the appropriate `domain-model/` directory.

- Use `export type` with a named export (not default export).
- The type name MUST match the file name exactly.
- Every type MUST have an `id: number` field as its first property.
- All fields except `id` MUST be nullable (`| null`), unless the field is a required primitive that is always present (like `Tenant.nome`). When in doubt, make it nullable.
- Optional collection fields (arrays that may or may not be included in the API response) use `?: Type[]` syntax — NOT `| null` and NOT `| undefined`. This signals "the property may be absent from the object entirely" (the backend omits it depending on the endpoint), as opposed to `| null` which means "the property is present but empty." Do NOT add `| undefined` — with `exactOptionalPropertyTypes` enabled in `tsconfig.json`, this keeps the type strict: the property is either absent or a real array, never explicitly `undefined`. Mappers MUST use the conditional spread pattern to construct these fields (see infrastructure layer rule).
  ```ts
  tarefas?: Tarefa[];
  ```

```ts
export type MeuTipo = {
  id: number;
  descricao: string | null;
};
```

### 2. Imports for related domain types

Always use `import type` — never value imports for domain types.

Import path rules:
- Within the same `domain-model/` directory → use relative imports:
  ```ts
  import type { Status } from "./Status";
  import type { Metodologia } from "./Metodologia";
  ```
- From the shared domain model into a feature (or cross-feature) → use the `@/` path alias:
  ```ts
  import type { Status, Metodologia } from "@/domain-model";
  ```
- From another feature's domain model → use the `@/features/` path alias:
  ```ts
  import type { Projeto } from "@/features/projetos/domain-model";
  ```
- From shared utility types → use the `@/` path alias:
  ```ts
  import type { Pagination } from "@/types";
  ```

Never use relative paths (`../`) to reach outside the current layer or feature. Always use `@/` aliases for cross-boundary imports.

### 3. Handling circular dependencies

When two feature domain types reference each other (e.g., `Projeto` ↔ `Tarefa`), use inline stub types at the top of the file to break the cycle:

```ts
// Stub types to avoid circular dependencies
type Projeto = { id: number; nome: string | null };
type Status = { id: number };

export type Tarefa = {
  id: number;
  projeto: Projeto | null;
  status: Status | null;
  nome: string | null;
  descricao: string | null;
  tarefas?: Tarefa[];
};
```

Rules for stubs:
- Declare them as local `type` aliases (not exported) before the main type.
- Include only the minimal fields needed (`id` plus any fields actually used in the UI for that relationship).
- Add a comment explaining why the stub exists.

### 4. Relationship fields

- Single related entity: `relatedType: RelatedType | null`
- Optional collection: `relatedTypes?: RelatedType[]`
- Inline nested objects (when the related entity is small and not a standalone domain type):
  ```ts
  usuario: { id: number; nome: string; email: string } | null;
  ```

### 5. Update the barrel file

Add the new type to `index.ts` in the same `domain-model/` directory using `export type`:

```ts
export type { MeuTipo } from "./MeuTipo";
```

- Keep exports sorted alphabetically.
- In the shared `src/domain-model/index.ts`, include the JSDoc comment block at the top:
  ```ts
  /**
   * Barrel file for domain model exports.
   * Centralizes all domain model type definitions for easy importing.
   */
  ```
- Feature-level barrel files are minimal — just the re-exports, no comment block.

## Field Type Conventions

| Data kind | TypeScript type |
|---|---|
| Identifiers | `number` |
| Text | `string \| null` |
| Numeric values | `number \| null` |
| Dates | `string \| null` (ISO string) |
| Boolean-like flags | `number \| null` (0/1 from backend) |

## Modifying an Existing Domain Type

1. Add/remove/rename fields directly in the type file.
2. If adding a new relationship, follow the import and nullability conventions above.
3. If the change introduces a circular dependency, apply the stub pattern.
4. The barrel file only needs updating if the type is being renamed or is new.
