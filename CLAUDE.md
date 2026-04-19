# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Build**: `npm run build` - Compiles TypeScript to ESM and CJS using tsup
- **Dev mode**: `npm run dev` - Watch mode for development
- **Test**: `npm run test` - Run all tests with Vitest
- **Test (watch)**: `npm run test:watch` - Run tests in watch mode
- **Single test**: `npx vitest run tests/createServerAction.test.ts` - Run a specific test file

## Architecture

This is a TypeScript library for building type-safe server actions in Next.js. It uses a chainable builder pattern with Standard Schema v1 support for validation.

### Core Flow

`createServerAction()` → `buildServerAction()` → chainable methods → `handler()`

### Key Components

- **buildServerAction.ts**: Core builder that returns chainable methods. Maintains state: context (`ctx`), metadata, schema, middlewares array, and lifecycle hooks.

- **Middleware types**:
  - `use` (createMiddleware): Runs before schema validation
  - `useSafe` (createSafeMiddleware): Runs after schema validation

- **Lifecycle hooks** (in execution order):
  1. `onStart` → 2. `use` middlewares → 3. `onBeforeSchema` → 4. schema validation → 5. `onAfterSchema` → 6. `useSafe` middlewares → 7. `onBeforeHandler` → 8. handler execution → 9. `onSuccess`/`onError` → 10. `onFinally`

- **chains/methods/**: Each chainable method (`use`, `useSafe`, `schema`, `metadata`, `handler`) returns a new builder instance with updated state.

- **chains/lifecycles/**: Hook registration functions that attach callbacks to the hooks object.

- **types/standard-schema.ts**: Standard Schema v1 interface for schema validation compatibility (works with Zod, Valibot, ArkType, etc.).

### Handler Return Type

Server actions return `{ status: "success", data } | { status: "failure", error }`.