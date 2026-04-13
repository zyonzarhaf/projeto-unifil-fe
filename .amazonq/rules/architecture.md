# Project Architecture

This project follows the **Onion Architecture** pattern, applied at both global and feature levels.

## Architecture Levels

### Global Level (`src/`)
Shared concerns across the entire application:

- **`domain-model/`** - Shared domain entities (Status, Metodologia, Papel, etc.)
- **`application-services/`** - Shared repository interfaces (IStatusRepository, etc.)
- **`infrastructure/`** - Shared adapters and Axios repositories
- **`domain-services/`** - Shared business logic
- **`ui/`** - Shared UI components, layouts, pages, routing, and configuration

### Feature Level (`src/features/{feature-name}/`)
Feature-specific concerns organized with the same architectural layers:

- **`domain-model/`** - Feature-specific domain entities
- **`application-services/`** - Feature-specific repository interfaces and application services
- **`infrastructure/`** - Feature-specific adapters and Axios repositories
- **`domain-services/`** - Feature-specific business logic
- **`ui/`** - Feature-specific UI components, hooks, pages, adapters, and schemas

## Layer Examples

> **Note:** The examples below use `{Entity}`, `{entity}`, `{Entities}`, and `{entities}` as **PLACEHOLDERS**. These patterns apply to ANY feature in the project (Projeto/projeto/Projetos/projetos, Tarefa/tarefa/Tarefas/tarefas, etc.), not just one specific feature.

### 1. Domain Model
Defines the entity structure with all properties and relationships using JSDoc typedef.

```javascript
// src/features/{entities}/domain-model/{Entity}.js
/**
 * Domain model representing a {Entity} entity.
 * Contains all properties and relationships for {entity} management.
 * 
 * @typedef {Object} {Entity}
 * @property {number} id - Unique identifier
 * @property {RelatedEntity|null} relatedEntity - Related entity object (related_entity_id position)
 * @property {AnotherEntity|null} anotherEntity - Another entity object (another_entity_id position)
 * @property {string} nome - Entity name
 * @property {string} descricao - Entity description
 * @property {number} someNumericField - Some numeric field
 * @property {boolean} someBooleanField - Some boolean field
 * @property {string} someField - Some field
 * @property {string} anotherField - Another field
 * @property {string} createdAt - Creation timestamp
 * @property {string} updatedAt - Update timestamp
 * @property {Array<ChildEntity>} childEntities - All child entities associated with this {entity}
 * @property {Array<RelatedEntity>} relatedEntities - All related entities associated with this {entity}
 */
export const {Entity} = {};
```

### 2. Repository Interface
Defines the contract for data access operations.

```javascript
// src/features/{entities}/application-services/I{Entity}Repository.js
/**
 * Repository interface for {Entity} entities.
 * Defines the contract for {entity} data access operations.
 * 
 * @typedef {Object} I{Entity}Repository
 * @property {function(Object): Promise<{Entity}>} create{Entity} - Creates a new {entity}
 * @property {function(number): Promise<void>} delete{Entity}ById - Deletes a {entity} by ID
 * @property {function(Object=): Promise<Object>} find{Entities} - Finds {entities} with entities and metadata
 * @property {function(number): Promise<{Entity}>} get{Entity}ById - Gets a {entity} by ID
 * @property {function(number, Object): Promise<{Entity}>} update{Entity}ById - Updates a {entity} by ID
 */
export const I{Entity}Repository = {};
```

### 3. Application Service
Orchestrates business logic and coordinates between repositories. Provides high-level operations for the UI layer.

```javascript
// src/features/{entities}/application-services/{Entity}ApplicationService.js
import {
  IRelatedEntityRepository,
  IAnotherEntityRepository,
} from "@/application-services";

import { IChildEntityRepository } from "../../child-entities/application-services/IChildEntityRepository";

import { I{Entity}Repository } from "./I{Entity}Repository";

/**
 * Application service for {Entity}-related operations.
 * Orchestrates business logic and coordinates between repositories and domain services.
 * 
 * @param {Object} repositories - Object containing all required repository implementations
 * @param {I{Entity}Repository} repositories.{entity}Repository - Repository for {entity} operations
 * @param {IRelatedEntityRepository} repositories.relatedEntityRepository - Repository for related entity operations
 * @param {IAnotherEntityRepository} repositories.anotherEntityRepository - Repository for another entity operations
 * @param {IChildEntityRepository} repositories.childEntityRepository - Repository for child entity operations
 * @returns {Object} Service object with {entity}-related business operations
 */
const {Entity}ApplicationService = (repositories) => {
  const { 
    {entity}Repository, 
    relatedEntityRepository,
    anotherEntityRepository,
    childEntityRepository,
  } = repositories;

  return {
    /**
     * Creates a new {entity}.
     * 
     * @param {Object} payload - {Entity} data for creation
     * @returns {Promise<Object>} Promise that resolves to the created {entity} object
     */
    create{Entity}: async (payload) => {
      // Example validation from the domain service layer: 
      // {Entity}ValidationService.validate{Entity}(payload);
      return await {entity}Repository.create{Entity}(payload);
    },

    /**
     * Deletes a {entity} by its ID.
     * 
     * @param {number|string} id - The {entity} ID
     * @returns {Promise<void>} Promise that resolves when the {entity} is deleted
     */
    delete{Entity}ById: async (id) => {
      return await {entity}Repository.delete{Entity}ById(id);
    },

    /**
     * Finds {entities} based on provided parameters.
     * 
     * @param {Object} params - Search parameters for filtering {entities}
     * @returns {Promise<Object>} Promise that resolves to an object with entities and metadata
     */
    find{Entities}: async (params = {}) => {
      return await {entity}Repository.find{Entities}(params);
    },

    /**
     * Retrieves all available related entities.
     * 
     * @returns {Promise<Array<RelatedEntity>>} Promise that resolves to an array of RelatedEntity objects
     */
    findRelatedEntities: async () => {
      return await relatedEntityRepository.findRelatedEntities();
    },

    /**
     * Retrieves all available another entities.
     * 
     * @param {Object} params - Search parameters for filtering another entities
     * @returns {Promise<Array<AnotherEntity>>} Promise that resolves to an array of AnotherEntity objects
     */
    findAnotherEntities: async (params = {}) => {
      return await anotherEntityRepository.findAnotherEntities(params);
    },

    /**
     * Retrieves all available child entities.
     * 
     * @param {Object} params - Search parameters for filtering child entities
     * @returns {Promise<Array<ChildEntity>>} Promise that resolves to an array of ChildEntity objects
     */
    findChildEntities: async (params = {}) => {
      return await childEntityRepository.findChildEntities(params);
    },

    /**
     * Retrieves a specific {entity} by its ID.
     * 
     * @param {number|string} id - The {entity} ID
     * @returns {Promise<Object>} Promise that resolves to the {entity} object
     */
    get{Entity}ById: async (id) => {
      return await {entity}Repository.get{Entity}ById(id);
    },

    /**
     * Updates an existing {entity} by its ID.
     * 
     * @param {number|string} id - The {entity} ID
     * @param {Object} payload - Updated {entity} data
     * @returns {Promise<Object>} Promise that resolves to the updated {entity} object
     */
    update{Entity}ById: async (id, payload) => {
      return await {entity}Repository.update{Entity}ById(id, payload);
    }
  };
};

// Todo: call domain services to validate data and/or apply additional rules

export default {Entity}ApplicationService;
```

### 4. Repository Implementation
Implements the repository interface using Axios for HTTP requests. Uses adapters for data transformation.

```javascript
// src/features/{entities}/infrastructure/Axios{Entity}Repository.js
import { apiClient } from "@/infrastructure/api-client";

import {Entity}Adapter from "./{Entity}Adapter";

/**
 * Axios-based repository implementation for {Entity} entities.
 * Handles HTTP requests to manage {entity} data via API.
 * 
 * @implements {I{Entity}Repository}
 * @returns {Object} Repository object with {entity}-related methods
 */
const Axios{Entity}Repository = () => {
  return {
    /**
     * Creates a new {entity}.
     * 
     * @param {Object} payload - {Entity} data for creation
     * @returns {Promise<{Entity}>} Promise that resolves to the created {entity}
     * @throws {Error} When the API request fails
     */
    create{Entity}: async (payload) => {
      try {
        const dto = {Entity}Adapter.toDto(payload);
        const { data } = await apiClient.post(
          import.meta.env.VITE_API_{ENTITIES}, 
          dto
        );
        return {Entity}Adapter.toDomain(data);

      } catch (error) {
        throw new Error(`Falha ao criar {entity}: ${error.message}`);
      }
    },

    /**
     * Deletes a {entity} by its ID.
     * 
     * @param {number} id - The {entity} ID
     * @returns {Promise<void>} Promise that resolves when the {entity} is deleted
     * @throws {Error} When the API request fails
     */
    delete{Entity}ById: async (id) => {
      await apiClient.delete(`${import.meta.env.VITE_API_{ENTITIES}}/${id}`);
    },

    /**
     * Finds {entities} with optional filtering parameters.
     * 
     * @param {Object} params - Search and filter parameters
     * @returns {Promise<Object>} Promise that resolves to an object with entities and metadata
     * @throws {Error} When the API request fails
     */
    find{Entities}: async (params = {}) => {
      try {
        const { data } = await apiClient.get(
          import.meta.env.VITE_API_{ENTITIES},
          { params }
        );

        return {
          data: {Entity}Adapter.toDomainArray(data.data),
          metadata: data.meta
        };

      } catch (error) {
        throw new Error(`Falha ao buscar {entities}: ${error.message}`);
      }
    },

    /**
     * Retrieves a specific {entity} by its ID.
     * 
     * @param {number} id - The {entity} ID
     * @returns {Promise<{Entity}>} Promise that resolves to the {entity} object
     * @throws {Error} When the API request fails
     */
    get{Entity}ById: async (id) => {
      try {
        const { data } = await apiClient.get(
          `${import.meta.env.VITE_API_{ENTITIES}}/${id}`
        );
        return {Entity}Adapter.toDomain(data);

      } catch (error) {
        throw new Error(`Falha ao buscar o {entity} #${id}: ${error.message}`);
      }
    },

    /**
     * Updates an existing {entity} by its ID.
     * 
     * @param {number} id - The {entity} ID
     * @param {Object} payload - Updated {entity} data
     * @returns {Promise<{Entity}>} Promise that resolves to the updated {entity}
     * @throws {Error} When the API request fails
     */
    update{Entity}ById: async (id, payload) => {
      try {
        const dto = {Entity}Adapter.toDto(payload);
        const { data } = await apiClient.put(
          `${import.meta.env.VITE_API_{ENTITIES}}/${id}`, 
          dto
        );
        return {Entity}Adapter.toDomain(data);

      } catch (error) {
        throw new Error(
          `Não foi possível atualizar o {entity} #${id}: ${error.message}`
        );
      }
    },
  };
};

export default Axios{Entity}Repository;
```

### 5. Adapter
Transforms data between API format (snake_case) and domain format (camelCase). Handles nested relationships.

```javascript
// src/features/{entities}/infrastructure/{Entity}Adapter.js
import { RelatedEntityAdapter } from "@/infrastructure";
import { ChildEntityAdapter } from "@/features/child-entities/infrastructure";
import { AnotherEntityAdapter } from "@/features/another-entities/infrastructure";

/**
 * Adapter for transforming {Entity} data between domain and DTO formats.
 * Handles snake_case to camelCase conversion and vice versa.
 */
const {Entity}Adapter = {
  /**
   * Transforms a DTO (Data Transfer Object) to domain model format.
   * Converts snake_case properties to camelCase.
   * 
   * @param {Object} dto - {Entity} DTO from API with associated models
   * @returns {{Entity}} {Entity} domain object with camelCase properties
   */
  toDomain: (dto) => {
    if (!dto) return null;

    return {
      id: dto.id,
      relatedEntity: RelatedEntityAdapter.toDomain(dto.related_entity),
      anotherEntity: AnotherEntityAdapter.toDomain(dto.another_entity),
      nome: dto.nome,
      descricao: dto.descricao,
      someNumericField: dto.some_numeric_field,
      someBooleanField: dto.some_boolean_field,
      someField: dto.some_field,
      anotherField: dto.another_field,
      createdAt: dto.created_at,
      updatedAt: dto.updated_at,
      childEntities: ChildEntityAdapter.toDomainArray(dto.childEntities),
      relatedEntities: RelatedEntityAdapter.toDomainArray(dto.relatedEntities),
    };
  },

  /**
   * Transforms a domain model to DTO format.
   * Converts camelCase properties to snake_case for API consumption.
   * 
   * @param {{Entity}} entity - {Entity} domain object with primitive types
   * @returns {Object} {Entity} DTO with snake_case properties
   */
  toDto: (entity) => {
    if (!entity) return null;
    
    return {
      id: entity.id,
      related_entity_id: entity.relatedEntityId,
      another_entity_id: entity.anotherEntityId,
      nome: entity.nome,
      descricao: entity.descricao,
      some_numeric_field: entity.someNumericField,
      some_boolean_field: entity.someBooleanField,
      some_field: entity.someField,
      another_field: entity.anotherField,
      child_entity_id: entity.childEntityId,
      created_at: entity.createdAt,
      updated_at: entity.updatedAt,
    };
  },

  /**
   * Transforms an array of DTOs to domain model format.
   * 
   * @param {Array<Object>} dtos - Array of {entity} DTOs from API
   * @returns {Array<{Entity}>} Array of {entity} domain objects
   */
  toDomainArray: (dtos) => {
    if (!dtos || !Array.isArray(dtos)) return [];
    return dtos.map(dto => {Entity}Adapter.toDomain(dto));
  },
};

export default {Entity}Adapter;
```

### 6. UI Hook
Custom React hook that uses React Query and Application Service. Centralizes data fetching, mutations, and provides multiple data shapes.

```javascript
// src/features/{entities}/ui/hooks/use{Entity}Service.js
import { notifications } from "@mantine/notifications";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useMemo } from "react";
import { useNavigate } from "react-router";

import { {Entity}ApplicationService } from "@/features/{entities}/application-services";
import CardAdapter from "@/features/{entities}/ui/adapters/CardAdapter";
import PaginationAdapter from "@/features/{entities}/ui/adapters/PaginationAdapter";
import TableAdapter from "@/features/{entities}/ui/adapters/TableAdapter";
import AxiosChildEntityRepository from "@/features/child-entities/infrastructure/AxiosChildEntityRepository";
import AxiosAnotherEntityRepository from "@/features/another-entities/infrastructure/AxiosAnotherEntityRepository";
import { 
  AxiosRelatedEntityRepository,
} from "@/infrastructure";

import { Axios{Entity}Repository } from "../../infrastructure";

/**
 * Custom hook that centralizes {entity} data fetching and transformations.
 * Uses React Query for data management and provides multiple data shapes via adapters.
 * 
 * @param {Object} options - Hook configuration options
 * @param {integer} options.id - {Entity} ID to retrieve a specific {entity} from the service
 * @param {Object} options.{entity} - {Entity} query config { enabled, params }
 * @param {Object} options.{entities} - {Entities} query config { enabled, params }
 * @param {Object} options.relatedEntities - RelatedEntities query config { enabled, params }
 * @param {Object} options.anotherEntities - AnotherEntities query config { enabled, params }
 * @param {Object} options.childEntities - ChildEntities query config { enabled, params }
 * @returns {Object} Object containing React Query states and adapted data
 */
const use{Entity}Service = ({
  id = null,
  {entity} = { enabled: false, params: {} },
  {entities} = { enabled: false, params: {} },
  relatedEntities = { enabled: false, params: {} },
  anotherEntities = { enabled: false, params: {} },
  childEntities = { enabled: false, params: {} },
} = {}) => {
  // Application Service
  const {entity}ApplicationService = useMemo(
    () =>
      {Entity}ApplicationService({
        {entity}Repository: Axios{Entity}Repository(),
        relatedEntityRepository: AxiosRelatedEntityRepository(),
        anotherEntityRepository: AxiosAnotherEntityRepository(),
        childEntityRepository: AxiosChildEntityRepository(),
      }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Queries
  const {entity}Query = useQuery({
    queryKey: ["{entity}", id, {entity}.params],
    queryFn: () => {entity}ApplicationService.get{Entity}ById(id),
    enabled: {entity}.enabled && !!id,
  });

  const {entities}Query = useQuery({
    queryKey: ["{entities}", {entities}.params],
    queryFn: () => {entity}ApplicationService.find{Entities}({entities}.params),
    enabled: {entities}.enabled,
  });

  const relatedEntitiesQuery = useQuery({
    queryKey: ["relatedEntities", relatedEntities.params],
    queryFn: () => {entity}ApplicationService.findRelatedEntities(relatedEntities.params),
    enabled: relatedEntities.enabled,
  });

  const anotherEntitiesQuery = useQuery({
    queryKey: ["anotherEntities", anotherEntities.params],
    queryFn: () => {entity}ApplicationService.findAnotherEntities(anotherEntities.params),
    enabled: anotherEntities.enabled,
  });

  const childEntitiesQuery = useQuery({
    queryKey: ["childEntities", childEntities.params],
    queryFn: () => {entity}ApplicationService.findChildEntities(childEntities.params),
    enabled: childEntities.enabled,
  });

  // Mutation handlers
  const handleMutationSuccess = ({
    title = "Cadastros",
    message = "Operação realizada com sucesso!",
    color = "green" 
  }) => {
    notifications.show({
      title,
      message,
      color,
    });
    queryClient.invalidateQueries({ queryKey: ["{entities}"] });
  };

  const handleMutationError = ({
    title = "Cadastros",
    message = "Operação falhou.",
    color = "red" 
  }) => {
    notifications.show({
      title,
      message,
      color,
    });
  };

  // Mutations
  const create{Entity}Mutation = useMutation({
    mutationFn: (payload) => {entity}ApplicationService.create{Entity}(payload),
    onSuccess: () => {
      handleMutationSuccess({
        message: "{Entity} cadastrado com sucesso!",
      });
      navigate("/cadastros/{entities}");
    },
    onError: (error) => handleMutationError({
      message: `${error.message}`,
    }),
  });

  const delete{Entity}Mutation = useMutation({
    mutationFn: (id) => {entity}ApplicationService.delete{Entity}ById(id),
    onSuccess: () => handleMutationSuccess({
      message: "{Entity} removido com sucesso!" 
    }),
    onError: (error) => handleMutationError({
      message: `${error.message}` 
    })
  });

  const update{Entity}Mutation = useMutation({
    mutationFn: ({ id, payload }) => (
      {entity}ApplicationService.update{Entity}ById(id, payload)
    ),
    onSuccess: () => {
      handleMutationSuccess({
        message: "Dados do {entity} atualizados com sucesso!",
      });
      navigate("/cadastros/{entities}");
    },
    onError: (error) => handleMutationError({
      message: `${error.message}`,
    }),
  });

  // Adapted data (memoized)
  const cardData = useMemo(
    () =>
      {entities}Query.isSuccess && {entities}Query.data?.data
        ? {entities}Query.data.data.map({entity} => CardAdapter({ {entity} }))
        : [],
    [{entities}Query.isSuccess, {entities}Query.data]
  );

  const paginationData = useMemo(
    () =>
      {entities}Query.isSuccess && {entities}Query.data?.metadata 
        ? PaginationAdapter({entities}Query.data.metadata)
        : null,
    [{entities}Query.isSuccess, {entities}Query.data]
  );

  const tableData = useMemo(
    () =>
      {entities}Query.isSuccess 
        && {entities}Query.data?.data 
        && childEntitiesQuery.data?.data
        && relatedEntitiesQuery.data?.data
          ? TableAdapter(
            { 
              {entities}: {entities}Query.data.data, 
              childEntities: childEntitiesQuery.data.data,
              relatedEntities: relatedEntitiesQuery.data.data, 
            }, 
          )
          : null,
    [
      {entities}Query.isSuccess,
      {entities}Query.data,
      childEntitiesQuery.data,
      relatedEntitiesQuery.data
    ]
  );

  // Return object structure
  return {
    // Single entity
    {entity}: {
      data: {entity}Query.data || null,
      error: {entity}Query.error,
      isError: {entity}Query.isError,
      isPending: {entity}Query.isPending,
    },

    // Collection of entities
    {entities}: {
      cardData,
      data: {entities}Query.data?.data || [],
      error: {entities}Query.error,
      isError: {entities}Query.isError,
      isPending: {entities}Query.isPending,
      metadata: {entities}Query.data?.metadata || null,
      paginationData,
      tableData,
      refetch: () => queryClient.invalidateQueries({
        queryKey: ["{entities}"] 
      }),
    },

    // Related entities
    relatedEntities: {
      data: relatedEntitiesQuery.data || [],
      error: relatedEntitiesQuery.error,
      isError: relatedEntitiesQuery.isError,
      isPending: relatedEntitiesQuery.isPending,
    },

    // Another entities
    anotherEntities: {
      data: anotherEntitiesQuery.data?.data || [],
      error: anotherEntitiesQuery.error,
      isError: anotherEntitiesQuery.isError,
      isPending: anotherEntitiesQuery.isPending,
      metadata: anotherEntitiesQuery.data?.metadata || null,
    },

    // Child entities
    childEntities: {
      data: childEntitiesQuery.data?.data || [],
      error: childEntitiesQuery.error,
      isError: childEntitiesQuery.isError,
      isPending: childEntitiesQuery.isPending,
      metadata: childEntitiesQuery.data?.metadata || null,
    },

    // Mutations
    create{Entity}Mutation,
    delete{Entity}Mutation,
    update{Entity}Mutation,
  };
};

export default use{Entity}Service;
```

## Key Concepts

### Adapters
Located in `infrastructure/` layers, adapters transform data between formats:
- **`toDomain(dto)`** - Converts API response (snake_case) to domain model (camelCase)
- **`toDto(domain)`** - Converts domain model (camelCase) to API request (snake_case)
- **`toDomainArray(dtos)`** - Converts array of DTOs to array of domain models

### Repository Pattern
- **Interfaces** define contracts in `application-services/` using JSDoc typedef
- **Implementations** use Axios in `infrastructure/` with proper error handling
- Repositories use adapters to transform data bidirectionally
- Method names follow convention: `create{Entity}`, `delete{Entity}ById`, `find{Entities}`, `get{Entity}ById`, `update{Entity}ById`

### Application Services
- Orchestrate business logic
- Coordinate between multiple repositories
- Provide high-level operations for UI layer
- Accept repositories as dependency injection
- Include JSDoc documentation for all methods

### UI Layer
- **Hooks** - Custom React hooks using React Query and Application Services
  - Accept configuration object with `enabled` and `params` for each query
  - Return structured object with data, error states, and mutations
  - Use `useMemo` for adapted data (cards, tables, pagination)
  - Handle success/error notifications
  - Invalidate queries on mutations
- **Components** - React components for UI
- **Pages** - Full page components
- **Adapters** - Transform domain data to UI-specific formats (tables, cards, pagination)
- **Schemas** - Zod validation schemas for forms

### Hook Return Structure
The `use{Entity}Service` hook returns an object with:
1. **Single entity** - `{entity}: { data, error, isError, isPending }`
2. **Collection** - `{entities}: { data, cardData, tableData, paginationData, metadata, error, isError, isPending, refetch }`
3. **Related entities** - Each with `{ data, error, isError, isPending, metadata? }`
4. **Mutations** - `create{Entity}Mutation`, `delete{Entity}Mutation`, `update{Entity}Mutation`

## Data Flow

```
API (snake_case) 
  ↓ Adapter.toDomain()
Domain Model (camelCase)
  ↓ Application Service (Business Logic)
Domain Model (camelCase)
  ↓ UI Hook (React Query)
React Component
  ↓ User Action
Domain Model (camelCase)
  ↓ Adapter.toDto()
API (snake_case)
```

## Backend Integration

### Migration Files as Source of Truth
When creating or modifying a feature, **ALWAYS** reference the corresponding migration file in the backend project (`/home/zyon/projeto-unifil-general-api/database/migrations/`) to determine:
- Database table structure
- Field names (snake_case in database)
- Field types (string, integer, boolean, timestamps, etc.)
- Foreign key relationships
- Nullable fields
- Default values

The migration file defines the exact structure that the API will return, ensuring the frontend domain models and adapters match the backend schema.

### Backend Routes as API Endpoints
**ALWAYS** reference the backend route files (`/home/zyon/projeto-unifil-general-api/routes/api.php` and `/home/zyon/projeto-unifil-general-api/routes/web.php`) to:
- Identify available API endpoints
- Determine correct route names for `.env.local` configuration
- Define environment variables in format: `VITE_API_{ROUTE_NAME}` (uppercase, underscores)
- Use these variables in Axios repository implementations: `import.meta.env.VITE_API_{ROUTE_NAME}`

Example:
- Backend route: `/api/projetos`
- Environment variable: `VITE_API_PROJETOS=http://localhost:8000/api/projetos`
- Repository usage: `apiClient.get(import.meta.env.VITE_API_PROJETOS)`

## Authentication Strategy

This frontend uses **stateful authentication** with the Laravel backend:
- Session-based authentication with cookies
- CSRF token protection
- Sanctum SPA authentication

## Form Components Pattern

Form components should follow this standardized pattern using Mantine components with custom form hooks:

### 1. Form Component
```javascript
// src/ui/pages/{entities}/Cadastrar{Entity}.jsx
import {
  Button,
  Grid,
  Group,
  Paper,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";

import { use{Entity}Form } from "@/ui/hooks";

const Cadastrar{Entity} = ({ id }) => {
  const form = use{Entity}Form(id);

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit(formData => form.submit(formData))}>
        <Stack gap="md">
          <Grid mb="lg">
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput
                required
                label="Field Label"
                placeholder="Placeholder text"
                {...form.getInputProps("fieldName")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 6 }}>
              <Select
                comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
                required
                searchable
                clearable
                label="Related Entity"
                placeholder="(Select an option)"
                data={form.htmlSelectOptions.relatedEntities}
                {...form.getInputProps("relatedEntityId")}
              />
            </Grid.Col>
          </Grid>

          <Group justify="flex-end" mt="xl">
            <Button
              variant="light"
              onClick={() => form.reset()}
              disabled={form.submitting}
            >
              Limpar
            </Button>
            <Button type="submit" loading={form.submitting}>
              {id ? 'Atualizar' : 'Criar'}
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
};

export default Cadastrar{Entity};
```

### 2. Form Hook
```javascript
// src/ui/hooks/use{Entity}Form.js
import { useForm } from "@mantine/form";
import { zodResolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import {Entity}FormAdapter from "@/ui/adapters/{Entity}FormAdapter";
import {entity}FormSchema from "@/ui/schemas/{entity}FormSchema";

import { use{Entity}Service, useRelatedService } from "./";

const use{Entity}Form = (id) => {
  const {
    {entity},
    create{Entity}Mutation,
    update{Entity}Mutation,
  } = use{Entity}Service({
    {entity}: { enabled: !!id },
  });

  const { relatedEntities } = useRelatedService({
    relatedEntities: { enabled: true }
  });

  const { htmlSelectOptions, ...{entity}Data } = {Entity}FormAdapter({
    relatedEntities: relatedEntities.data,
    {entity}: {entity}.data,
  }); 

  const form = useForm({
    initialValues: {entity}Data.{entity},
    validate: zodResolver({entity}FormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && {entity}.data) {
      form.setValues({entity}Data.{entity});
    }

    return () => {
      form.reset();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [{entity}.data, id]);

  const submit = useCallback(
    async (formData) => {
      const parsed = {entity}FormSchema.parse(formData);

      if (id) {
        await update{Entity}Mutation.mutateAsync({ id, payload: parsed });
        return;
      }

      await create{Entity}Mutation.mutateAsync(parsed);
    }, [id, create{Entity}Mutation, update{Entity}Mutation]
  );

  const submitting = create{Entity}Mutation.isPending || update{Entity}Mutation.isPending;

  return { 
    ...form, 
    htmlSelectOptions, 
    submit,
    submitting,
  };
};

export default use{Entity}Form;
```

### 3. Form Adapter
```javascript
// src/ui/adapters/{Entity}FormAdapter.js
/**
 * Transforms a {Entity} entity into a form-compatible object for Mantine forms.
 * Used when pre-filling forms for updating existing {entity} data.
 * 
 * @param {Object} params - Parameters object
 * @param {Array} params.relatedEntities - Array of related entities
 * @param {{Entity}} params.{entity} - The {entity} entity to transform
 * @returns {Object} Form-compatible object with transformed values
 */

const {Entity}FormAdapter = ({ relatedEntities, {entity} }) => {
  return {
    {entity}: {
      relatedEntityId: {entity}?.relatedEntity?.id != null 
        ? String({entity}.relatedEntity.id) 
        : "",
      fieldName: {entity}?.fieldName ?? "",
      // Transform all fields to form-compatible format
    },
    htmlSelectOptions: {
      relatedEntities: relatedEntities?.map(e => ({
        value: String(e.id),
        label: String(e.nome),
      })) || [],
    },
  };
};

export default {Entity}FormAdapter;
```

### 4. Form Schema
```javascript
// src/ui/schemas/{entity}FormSchema.js
import { z } from "zod";

const {entity}FormSchema = z.object({
  relatedEntityId: z
    .preprocess(val => val || "",
      z.string().trim().min(1, {
        message: "Related entity is required" 
      })
    )
    .transform(val => val ? Number(val) : null),

  fieldName: z
    .string()
    .trim()
    .min(1, { message: "Field name is required" }),

  // Define validation and transformation for all fields
});

export default {entity}FormSchema;
```

### Form Pattern Guidelines:
- **Form Hook**: Manages form state, validation, data fetching, and submission
- **Form Adapter**: Transforms domain entities to form-compatible format
- **Zod Schema**: Handles validation and data transformation (camelCase ↔ snake_case)
- **Form Component**: Pure UI component that uses the form hook
- Use `zodResolver` for validation with `validateInputOnBlur: true`
- Handle both create and update scenarios via `id` prop
- Transform field names: camelCase in form ↔ snake_case in API payload
- Use Grid layout with responsive spans
- Provide Clear and Submit actions with loading states
