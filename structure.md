# Feature-Based File Structure for Enterprise Stack

This document outlines a recommended file and folder structure for a Vue.js-based enterprise dashboard application. It emphasizes modularity, scalability, and type safety using tools like `ts-rest`, `zod`, `vue-query`, `dexie`, `lucide icons`, and `socket.io`.

## Core Principles

1. **Feature-based organization**: Each feature of the application has its own folder containing components, composables, store modules, types, and API definitions.
2. **Type safety**: `ts-rest` with `zod` schemas ensure request/response validation and derived TypeScript types automatically shared between frontend and backend.
3. **Separation of concerns**: UI components, business logic, data access, and API definitions are isolated for easier testing and maintainability.
4. **Shared utilities**: Common helpers, constants, and styles placed in a shared or `lib` directory.

---

## Top-level Structure

```
├── public/
├── src/
│   ├── api/                  # ts-rest definitions & API client
│   │   └── index.ts          # central export & client
│   ├── assets/               # static assets (images, fonts)
│   ├── components/           # global/presentational components
│   ├── composables/           # reusable composition functions
│   ├── constants/            # application-wide constants
│   ├── features/             # feature folders (dashboard, auth, users...)
│   ├── hooks/                # vue-query hooks organized by feature
│   ├── icons/                # lucide icon wrappers
│   ├── plugins/              # Vue/plugin setup (socket.io, vue-query, dexie)
│   ├── services/             # non-API services (dexie DB, socket manager)
│   ├── stores/               # Pinia stores or equivalent if needed
│   ├── types/                # shared TypeScript types
│   ├── utils/                # utility functions/helpers
│   ├── views/                # router views (pages)
│   ├── App.vue
│   └── main.ts
├── server/                   # backend (node/express or similar)
│   ├── api/                  # ts-rest server definitions
│   ├── controllers/
│   ├── models/               # database models/ORM
│   ├── services/             # business logic layer
│   ├── utils/
│   ├── socket/               # socket.io handlers
│   └── index.ts
├── tests/                    # integration/e2e tests
├── package.json
└── tsconfig.json
```

---

## Feature Folder Example (e.g. `features/dashboard`)

```
features/dashboard/
├── components/               # dashboard-specific components
│   ├── ChartCard.vue
│   └── StatsTable.vue
├── composables/              # feature-specific composables
│   └── useDashboardMetrics.ts
├── hooks/                    # vue-query hooks for this feature
│   └── useFetchDashboard.ts
├── api.ts                    # ts-rest route definitions + zod schemas
├── types.ts                  # feature-specific types
├── store.ts                  # optional Pinia store for feature
└── DashboardView.vue         # primary view for this feature
```

### `api.ts` details

```ts
import { z } from "zod";
import { initServer } from "ts-rest/server";

export const dashboardApi = {
  getMetrics: {
    method: "GET",
    path: "/dashboard/metrics",
    responses: {
      200: z.object({ count: z.number(), items: z.array(z.any()) }),
    },
  },
};

export type DashboardAPI = typeof dashboardApi;
```

Shared schemas can live in `src/api/schemas` and reused.

---

## API & Type Sharing

- `src/api/index.ts` exports a ts-rest client configured with `vite` proxy.
- Backend mirrors definitions from `server/api` and uses the same `zod` schemas for validation.
- `ts-rest` `getRequest` and `getResponse` helpers produce request/response types used in frontend composables and tests.

---

## Data Fetching & Caching

- Use `vue-query` (in `src/plugins/vueQuery.ts`) for server state management.
- Hooks (`src/hooks/{feature}/...`) encapsulate queries and mutations.
- Provide retries, pagination and optimistic updates where appropriate.

---

## Offline Storage

- `dexie` for IndexedDB persistence. Define a database wrapper in `src/services/db.ts`.
- Sync strategies with backend using socket.io events.

---

## Real-time Communication

- Socket.io client setup in `src/plugins/socket.ts` and service wrapper (`src/services/socket.ts`).
- Events typed with shared TypeScript interfaces derived from `zod` schemas.

---

## Icons

- Wrap lucide icons in `src/icons/` for consistent styling and tree shaking.

---

## Workflow Summary

1. **Define API** with `ts-rest` + `zod` in feature folder.
2. **Implement backend route** using shared schemas.
3. **Generate client types** and use them in hooks/composables.
4. **Add UI components or views** under feature.
5. **Integrate real-time** using socket.io types and services.
6. **Write tests** referencing the same API definitions.

> This structure supports an enterprise environment by encouraging strong typing, modular features, and shared code between frontend and backend. It simplifies scaling and collaboration across teams.

---

## Adding a New Page / Feature

1. **Create feature folder:** `src/features/<featureName>` and mirror on server if needed (e.g. `server/api/<featureName>.ts`).
2. **Define API routes:** add `api.ts` with `ts-rest` definitions and `zod` schemas. Reuse shared schemas where applicable.
3. **Backend implementation:** register the route in your express/fastify server, import the same schemas for validation.
4. **Client hooks:** add vue-query hooks in `src/hooks/<featureName>/` using generated types (`getRequest`, `getResponse`).
5. **Views & components:** add a new `View.vue` in feature folder and register the route in Vue Router within `src/router/index.ts` or a centralized router file. Build sub-components in `components/` or `features/<featureName>/components`.
6. **State stores (optional):** if using Pinia, add a store file `store.ts` inside feature and register globally.
7. **Navigation & layout:** update global navigation/menu and add route guards if required.
8. **Icons & assets:** create an entry in `src/icons/` if new icons are needed; place static assets under `assets/` or `features/<featureName>/assets`.
9. **Documentation:** update README or internal docs describing the feature and data contracts.

**Page addition checklist:**

- [ ] Routing configured
- [ ] API client hook created
- [ ] View renders and calls hook
- [ ] Types imported/generated
- [ ] UX tests & accessibility checks

---

## Testing Strategy

### Unit Testing

- **Folders:** Put unit tests alongside files (`*.spec.ts` next to `.ts` or `.vue` files) or under `tests/unit/` grouped by feature.
- **Tools:** Use Jest or Vitest with `@vue/test-utils`.
- **Targets:**
  - Pure functions (composables, utilities, services) should have simple isolated tests.
  - `ts-rest` schemas can be tested by validating sample payloads.
- **Mocking:** Use `jest.mock`/`vi.mock` for API client calls; rely on generated types to create mock data.

### Component Testing

- Test Vue components in isolation with `@vue/test-utils`, verifying:
  - Props and events
  - Rendered output
  - Conditional rendering
  - Interaction (clicks, input)
  - Integration with composables/hooks by mocking them
- Snapshot tests can catch unintended layout shifts.

### API & Integration Tests

- **API contracts:** write tests (server-side or using a tool like `supertest`) that exercise each `ts-rest` endpoint and assert output types. Since types are shared you can ensure backend returns correct shapes.
- **End-to-end (E2E):** use Playwright/Cypress to navigate through feature pages, exercising real HTTP calls (with a test server) and socket events.

### Workflow for Testing a New Feature

1. **Write API contract tests** first (TDD-style) to define server behaviour.
2. **Implement backend & run API tests.**
3. **Add client hooks/view components and write unit/component tests** verifying they call the hooks and render correctly.
4. **Run integration/E2E tests** with the feature end-to-end.
5. **Use CI pipelines** to run linting, unit, and E2E automatically on pull requests.

> Consistently placing tests next to source files encourages developers to update tests when changing behaviour and makes it easier to find coverage gaps.
