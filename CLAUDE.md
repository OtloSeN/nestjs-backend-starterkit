# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run start:docker-services   # Postgres 17 (host port 5433) + MinIO + LocalStack via docker compose
npm run start:dev               # dev server with watch
npm run lint                    # ESLint with --fix (also runs on husky pre-commit)

npm test                        # runs test-DB migrations, then Jest (supertest API tests, --runInBand)
npm run test:coverage           # with coverage (85% global threshold)

npm run migration:create -- ./src/domain/migrations/<Name>
npm run migration:up            # (migration:down to revert, migration:show to list; :test variants target the test DB)

npm run seed                    # seed 'superadmin' role
npm run worker:create-admin     # CLI worker to create an admin
```

Requires **Node >= 24** (`.nvmrc`; run `nvm use`). Setup: copy `.env.example` to `.env`. Config is validated by Joi at startup (`configs/appConfig.ts`) and fails fast on missing vars. `NODE_ENV=test` automatically switches to the `TEST_DB_*` database, stub email transport, the TEST S3 client, and the ENV secrets client.

**Secrets**: sensitive values (`SECRET`, `DB_PASSWORD`, `MAIL_AUTH_USER/PASS`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`) flow through `lib/secrets/SecretsProvider` into `appConfig` — from a single JSON secret in AWS Secrets Manager when `SECRETS_CLIENT=AWS` (`AWS_SECRETS_NAME` names it; `AWS_ENDPOINT` points it at LocalStack for local testing), or straight from `process.env` when `SECRETS_CLIENT=ENV` (local dev default). The entry points (`app.ts`, `worker.ts`) must `await SecretsProvider.load()` **before** dynamically importing `configs/appConfig` — appConfig reads `SecretsProvider.secrets` synchronously at import time and only the ENV client can lazy-load synchronously (which is what makes jest tests and the TypeORM CLI work without a bootstrap step; running migrations in AWS mode is not supported — provide `DB_PASSWORD` via env for CLI migrations).

The postgres container creates both `starterkit` and `starterkit_test` databases via `docker/initdb/create-test-db.sql` (host port **5433** to avoid clashing with a locally installed Postgres on 5432). The LocalStack container (port 4566, SES) and `AWS_ENDPOINT` env var are forward-looking scaffolding — no SES email transport is implemented in `lib/email/EmailSender.ts` (only SMTP and TEST).

**Running a single test:** all tests execute through one Jest entry file (`tests/api/index.test.ts`). Either filter by title (`npm test -- -t "Admin: Create admin"`) or set `only: true` on a test object — the entry file runs only tests flagged `only`.

## Architecture

Two entry points, both bootstrapped manually (no `main.ts`):
- `app.ts` → `AppProvider` (`src/AppProvider.ts`): initializes typeorm-transactional context, winston logger (with AsyncLocalStorage request context), the Nest app, the TypeORM DataSource, S3 clients, signal handlers, and two Swagger docs (`/main-api-docs`, `/admin-api-docs`).
- `worker.ts` → `WorkerProvider` + commander: one-off CLI workers (`src/workers/`), registered in the `WORKERS` map in `worker.ts` and as providers in `src/worker.module.ts`.

Two API surfaces under `src/api/rest-api/`, each with its own session guard and Swagger doc:
- **Main API** — `/api/v1` (`main/`), user-facing
- **Admin API** — `/admin-api/v1` (`admin/`), role/permission-protected

URL prefixes are applied via `CustomRouterModule.register(path, modules)` in `admin.module.ts` / `main.module.ts` — a new feature module must be added both to the `modules` array (for the prefix) and imported.

### Request flow / use-case pattern

Controllers are thin — every endpoint delegates to an `@Injectable()` use case extending `BaseUseCase<Params, SessionContext, Return>` (`src/common/BaseUseCase.ts`):
- `run()` is wrapped in `@Transactional()` — every use case executes inside a DB transaction.
- Input validation is a Joi `validationSchema` (strips unknown keys; failures become `BadRequestException` with code `FORMAT_ERROR`).
- The same use-case file also declares `...Params`/`...Return` classes with `@ApiProperty` — Joi is the runtime validation, the classes exist for Swagger only.
- Use cases live outside the API layer in `src/useCases/<surface>/<resource>/` (Clean Architecture separation) — controllers, feature modules, and session guards import them via the `@useCases/*` alias. Naming convention: `<Surface><Resource><Action>`, e.g. `AdminAdminCreate`, one file per action.

Auth: JWT bearer tokens checked by `sessions.guard.ts` on each surface. `@IsPublic()` skips the guard; `@RequiredAdminPermissions([...])` enforces role permissions (admin side); the guard puts `sessionContext` on the request, extracted via the `sessionContext.decorator.ts` param decorator and passed into `useCase.run({ data, sessionContext })`.

### Domain layer (Active Record)

Models in `src/domain/models/` extend a custom `BaseEntity` that adds `findOneOrThrow` (→ `NotFoundException` with code `<ENTITY>_NOT_FOUND`), `createAndSave`, `update`, duplicate-key mapping to `NotUniqueException` (Postgres error code `23505`), and `createExtendedQueryBuilder`. Business logic lives on the models themselves (e.g. `Admin.register`, `admin.checkPassword`); use cases orchestrate and then serialize via **dumps** (`src/common/dumps/`) into DTOs (`src/common/dto/`) — never return entities directly.

The database is **PostgreSQL** (TypeORM): use `timestamp` (not `datetime`) and `jsonb` (not `json`) column types.

New entities must be added to the `entities` array in `src/domain/dataSource.ts` (no glob auto-discovery) plus a migration in `src/domain/migrations/`.

`lib/` holds app-agnostic infrastructure (logger, email sender with handlebars templates from `templates/`, S3 provider with S3/MINIO/TEST client implementations, secrets provider with AWS-Secrets-Manager/ENV clients). `configs/` holds env-based config.

### Path aliases

`src/*`, `lib/*`, `configs/*`, `tests/*` resolve from the repo root, plus `@common/*` → `src/common/`, `@domainModels/*` → `src/domain/models/`, and `@useCases/*` → `src/useCases/`. Defined in both `tsconfig.json` and `tests/jest.config.json` (`moduleNameMapper`) — keep them in sync.

### Tests

API-level supertest tests against a fully wired app (`tests/TestProvider.ts` extends `AppProvider`, no HTTP listen). Tests are plain objects `{ title, test, only? }` exported as arrays from `tests/api/<surface>/<resource>/<action>.ts` and aggregated through barrel `index.ts` files up to `tests/api/index.test.ts` — a new test file must be added to its resource's `index.ts`. Each test runs inside a transaction rolled back in `afterEach` (typeorm-transactional-tests), so tests don't pollute the DB. Fixtures come from `tests/TestFactory.ts` (creates users/admins/roles and JWT tokens). Tests require the Postgres docker service running and `TEST_DB_*` env vars (the `starterkit_test` DB is auto-created by the container's init script).

## Code style

Distinctive aligned formatting enforced by ESLint (flat config in `eslint.config.mjs` — ESLint 9, typescript-eslint 8, @stylistic 5): import `from` keywords and object-literal colons are column-aligned, 4-space indent. **No Prettier — deliberately.** Don't fight the style manually — write the code and run `npm run lint` (it auto-fixes, including import re-alignment via `align-import`). The abandoned-but-kept `eslint-plugin-align-import` and `eslint-plugin-more` plugins are loaded through `fixupPluginRules()` from `@eslint/compat`; `eslint-plugin-more` needs the peer-dependency override in `package.json` `overrides` to install with ESLint 9.
