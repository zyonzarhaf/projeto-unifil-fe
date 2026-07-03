# Domain Layer Rule

Instructions for creating or modifying domain model
types.

## Location

- Shared domain types: `src/domain-model/`

- Feature-specific domain types:
  `src/features/<feature-name>/domain-model/`

Use the shared location for types that are referenced
across multiple features (e.g., `Status`,
`Metodologia`, `Papel`). Use the feature location for
types that belong exclusively to a feature (e.g.,
`Projeto` inside `features/projetos`, `Tarefa` inside
`features/tarefas`).

## File Structure

Each domain type lives in its own file named after the
type in PascalCase:

```
domain-model/
├── MeuTipo.ts
└── index.ts
```

## Step-by-Step: Creating a New Domain Type

### 1. Define the type file

Create `<TypeName>.ts` inside the appropriate
`domain-model/` directory.

- Use `export type` with a named export (not default
  export).

- The type name MUST match the file name exactly.

- Every type MUST have an `id: number` field as its
  first property.

- All fields except `id` MUST be nullable (`| null`),
  unless the field is a required primitive that is
  always present. Example:

```ts
export type MeuTipo = {
  id: number;
  descricao: string | null;
};
```

### 2. Flat Shape — No Nested Types

Domain types are always flat. Never nest one domain
type inside another. Related entity data is
represented as scalar properties directly on the
type, prefixed with the entity name in camelCase.

Foreign keys use `<entity>Id: number | null`.
Display fields from related entities use
`<entity><Field>: string | null`.

Example — `Me.ts` (represents the authenticated
user with organization and project context):

```ts
export type Me = {
  organizacaoId: number | null;
  organizacaoNome: string | null;
  projetoId: number | null;
  projetoTitulo: string | null;
  usuarioEmail: string;
  usuarioId: number;
  usuarioNome: string;
  usuarioSobrenome: string;
  usuarioUsuario: string | null;
  usuarioPapel: string | null;
  usuarioPermissoes: string[];
};
```

Rules:
- Foreign key: `projetoId: number | null`
  (not `projeto: Projeto | null`)
- Display field: `projetoTitulo: string | null`
  (not `projeto: { titulo: string }`)
- Never import other domain types.

### 3. Import/Export Rules

- Never import related domain types. Enforce flat
  shapes at all times.

- Prioritize absolute imports with `@/` aliases.

- Keep exports sorted alphabetically.

### 4. Update the barrel file

Add the new type to `index.ts` in the same
`domain-model/` directory using `export type`:

```ts
export type { MeuTipo } from "./MeuTipo";
```

- Keep exports sorted alphabetically.
- In the shared `src/domain-model/index.ts`,
  include the JSDoc comment block at the top:
  ```ts
  /**
   * Barrel file for domain model exports.
   * Centralizes all domain model type definitions
   * for easy importing.
   */
  ```
- Feature-level barrel files are minimal — just
  the re-exports, no comment block.

## Field Type Conventions

| Data kind | TypeScript type |
|---|---|
| Identifiers | `number` |
| Text | `string \| null` |
| Numeric values | `number \| null` |
| Dates | `string \| null` (ISO string) |
| Boolean-like flags | `number \| null` (0/1 from backend) |
| Foreign keys | `number \| null` |
| Permission lists | `string[]` |

## Modifying an Existing Domain Type

1. Add/remove/rename fields directly in the type
   file.
2. Keep the type flat — if you need data from a
   related entity, add `<entity><Field>` scalar
   properties (not nested objects).
3. The barrel file only needs updating if the type
   is being renamed or is new.
