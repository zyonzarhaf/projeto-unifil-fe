# Application Layer Rule

Instructions for creating or modifying
application-layer artifacts: Repository types and
ServiceFactory functions.

## Location

- Shared application services:
  `src/application-services/`

- Feature-specific application services:
  `src/features/<feature-name>/application-services/`

Use the shared location for entities referenced across
multiple features. Use the feature location for
entities that belong exclusively to a feature.

## File Structure

Each entity produces 2 files:

```
application-services/
├── MeuTipoRepository.ts
├── MeuTipoServiceFactory.ts
└── index.ts
```

---

## Step-by-Step: Creating Application Services for a New Entity

### 1. Repository Type

The Repository type defines the contract for data
access. It declares what operations are available
without specifying how they're implemented (that's the
infrastructure layer's job).

File: `<EntityName>Repository.ts`

```ts
import type { CanonicalResponse } from "@/types";

import type { MeuTipo } from "@/domain-model";
import type { MeuTipoCreationDto } from "@/infrastructure";

export type MeuTipoRepository = {
  createMeuTipo: (
    dto: MeuTipoCreationDto
  ) => Promise<CanonicalResponse<MeuTipo>>;
  deleteMeuTipoById: (id: number) => Promise<void>;
  findMeusTipos: (
    params?: Record<string, unknown>,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<MeuTipo>>;
  getMeuTipoById: (id: number) => Promise<CanonicalResponse<MeuTipo>>;
  updateMeuTipoById: (
    id: number,
    dto: Partial<MeuTipoCreationDto>
  ) => Promise<CanonicalResponse<MeuTipo>>;
};
```

Rules:

- `export type` with named export. Name =
  `<EntityName>Repository`.

- Five standard CRUD methods matching the Axios
  Repository implementation:

  - `create<Entity>(dto)` →
    `Promise<CanonicalResponse<DomainType>>`

  - `delete<Entity>ById(id)` → `Promise<void>`

  - `find<Entities>(params?, options?)` →
    `Promise<CanonicalResponse<DomainType>>`

  - `get<Entity>ById(id)` →
    `Promise<CanonicalResponse<DomainType>>`

  - `update<Entity>ById(id, dto)` →
    `Promise<CanonicalResponse<DomainType>>`

- `find` accepts `params?: Record<string, unknown>`
  for query parameters and `options?: { signal?:
  AbortSignal }` for request cancellation.

- `update` takes `Partial<CreationDto>` — not all
  fields are required on update.

- `delete` returns `void` — no response body.

- All other methods return
  `CanonicalResponse<DomainType>`.

Read-only repositories (e.g., dashboard views) may
expose only a subset of methods:

```ts
export type DashboardRepository = {
  findDashboardData: (
    params?: Record<string, unknown>
  ) => Promise<CanonicalResponse<DashboardData>>;
};
```

Non-standard repositories (e.g., authentication) may
have entirely different methods:

```ts
export type Authenticator = {
  login: (dto: UsuarioLoginDto) => Promise<void>;
  logout: () => Promise<void>;
  register: (dto: UsuarioCreationDto) => Promise<void>;
  me: () => Promise<CanonicalResponse<Me>>;
};
```

Import conventions for shared repositories:

- Domain type: `import type { MeuTipo } from
  "@/domain-model"`

- CreationDto: `import type { MeuTipoCreationDto }
  from "@/infrastructure"`

- CanonicalResponse: `import type { CanonicalResponse
  } from "@/types"`

Import conventions for feature-level repositories:

- Domain type: `import type { MeuTipo } from
  "../domain-model"`

- CreationDto: `import type { MeuTipoCreationDto }
  from "../infrastructure"`

- CanonicalResponse: `import type { CanonicalResponse
  } from "@/types"`

### 2. ServiceFactory

The ServiceFactory is a function that takes repository
dependencies and returns a Service type. It acts as
the composition point between the repository contract
and the UI layer.

File: `<EntityName>ServiceFactory.ts`

```ts
import type { MeuTipoRepository } from "./MeuTipoRepository";

type Dependencies = {
  meuTipoRepository: MeuTipoRepository;
};

export type MeuTipoService = {
  createMeuTipo: MeuTipoRepository["createMeuTipo"];
  deleteMeuTipoById: MeuTipoRepository["deleteMeuTipoById"];
  findMeusTipos: MeuTipoRepository["findMeusTipos"];
  getMeuTipoById: MeuTipoRepository["getMeuTipoById"];
  updateMeuTipoById: MeuTipoRepository["updateMeuTipoById"];
};

const MeuTipoServiceFactory = ({
  meuTipoRepository,
}: Dependencies): MeuTipoService => ({
  ...meuTipoRepository,
});

export default MeuTipoServiceFactory;
```

Rules:
- `Dependencies` is a local type (not exported)
  listing the repositories the service needs.

- `<EntityName>Service` is an exported type whose
  fields use indexed access types
  (`Repository["methodName"]`) to derive method
  signatures from the Repository — no manual
  duplication.

- The factory function destructures `Dependencies`,
  returns `<EntityName>Service`, and spreads the
  repository.

- `export default` for the factory function.

- The Service type is exported as a named `export
  type` (used by UI hooks to type the service).

Multi-repository services (e.g., a combined project
overview) pick only the methods they need:

```ts
type Dependencies = {
  projetoRepository: ProjetoRepository;
  tarefaRepository: TarefaRepository;
};

export type ProjetoOverviewService = {
  findProjetos: ProjetoRepository["findProjetos"];
  findTarefas: TarefaRepository["findTarefas"];
};

const ProjetoOverviewServiceFactory = ({
  projetoRepository,
  tarefaRepository,
}: Dependencies): ProjetoOverviewService => ({
  findProjetos: projetoRepository.findProjetos,
  findTarefas: tarefaRepository.findTarefas,
});
```

The Service type is the contract that controls what
the UI layer can access. If it lists fewer methods
than the repository exposes, the factory assigns
only those methods explicitly — no spread. This
applies equally to single-repo services that don't
want to expose all CRUD operations:

```ts
export type StatusListService = {
  findStatus: StatusRepository["findStatus"];
};

const StatusListServiceFactory = ({
  statusRepository,
}: Dependencies): StatusListService => ({
  findStatus: statusRepository.findStatus,
});
```

Use spread (`...repository`) only when the Service
exposes ALL methods from that repository.

### 3. Update the barrel file

Add both exports to `index.ts` in the same
`application-services/` directory.

```ts
export type { MeuTipoRepository } from "./MeuTipoRepository";
export { default as MeuTipoServiceFactory } from "./MeuTipoServiceFactory";
```

Rules:
- Repository: `export type` (type-only export).

- ServiceFactory: `export { default as ... }` (value
  export).

- Grouped by entity (Repository then ServiceFactory),
  sorted alphabetically.

---

## How the Application Layer Connects

The Repository type is the contract. The Axios
Repository (infrastructure layer) implements it. The
ServiceFactory wires them together. The DI container
(UI layer) assembles everything:

```
Repository type (application layer)
  ↑ implements
Axios Repository (infrastructure layer)
  ↑ injected into
ServiceFactory (application layer)
  ↑ called by
DIContainerContext (UI layer)
  ↑ consumed by
UI hooks
```

The ServiceFactory currently just spreads the
repository — it's a pass-through. But it exists as the
extension point where cross-cutting concerns can be
added without changing the repository or the UI. The
spread-then-override pattern lets you intercept
specific methods while leaving the rest untouched:

```ts
const ProjetoServiceFactory = ({
  projetoRepository,
}: Dependencies): ProjetoService => ({
  ...projetoRepository,
  findProjetos: async (params) => {
    console.log("[ProjetoService] findProjetos called with", params);
    return projetoRepository.findProjetos(params);
  },
});
```

This works for logging, caching, authorization, or any
other concern — override only the methods that need
it, everything else passes through unchanged.

## Modifying Existing Application Services

1. Adding a method: add it to the Repository type,
   then add the indexed access type to the Service
   type. The Axios Repository must also implement it.

2. Adding a dependency: add the new repository to
   `Dependencies`, add its methods to the Service
   type, and spread it in the factory function.

3. Renaming: update Repository type, Service type
   (indexed access), and the Axios Repository
   implementation.
