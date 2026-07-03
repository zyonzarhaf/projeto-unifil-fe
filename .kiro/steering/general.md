# General Conventions

## Import Ordering

Group imports in this order, separated by blank lines:

1. React (`import { ... } from "react"`)
2. External libraries (`@mantine/`, `@tanstack/`, `zod/v4`, etc.)
3. `@/` path aliases (cross-boundary imports)
4. Relative imports (`./`, `../`)

Always use `import type` for type-only imports.

## File Naming

| Artifact | Casing | Example |
|----------|--------|---------|
| Components | PascalCase | `TarefaForm.tsx` |
| Domain types | PascalCase | `Tarefa.ts` |
| Hooks | camelCase | `useTarefaForm.ts` |
| Schemas | camelCase | `tarefaFormSchema.ts` |
| Adapters | PascalCase | `TarefaFormAdapter.ts` |
| Mappers | PascalCase | `TarefaMapper.ts` |
| Utils | camelCase | `formatters.ts` |

## Barrel Files (index.ts)

- Every `domain-model/`, `application-services/`, and `infrastructure/` directory has an `index.ts`
- Exports sorted alphabetically
- Type exports use `export type { ... } from "..."`
- Value exports use `export { default as ... } from "..."`
- Shared barrels have a JSDoc comment block at the top
- Feature-level barrels are minimal (no comment block)

## Path Aliases

- `@/` → `src/` root
- Use `@/` for all cross-boundary imports (between features, between layers)
- Use relative imports only within the same directory/layer

## Error Handling

- API errors normalized to `CustomError` shape by the api-client interceptor
- `CustomError`: `{ status, message, validation, originalError }`
- UI components receive errors via mutation state (`error`, `isError`)
- Never catch errors in hooks unless adding specific recovery logic

## Environment Variables

- Prefix: `VITE_` (required by Vite)
- Access: `import.meta.env.VITE_API_BASE`
- Only `VITE_API_BASE` is currently used (API base URL)
