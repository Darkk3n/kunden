# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Kunden is a customer-management app: an ASP.NET Core (.NET 10) Web API on PostgreSQL (`api/`, solution `Kunden.sln` at the root) plus a Vite + React 17 TypeScript client (`web/`), run together from a root pnpm workspace. User-facing strings and error messages are in Spanish.

## Commands

Everything runs from the repo root (pnpm workspace with `web` as its only package):

```bash
cp .env.example .env    # Postgres credentials for docker-compose (must match appsettings.Development.json)
pnpm db:up              # podman compose: Postgres 18 as container kunden-db on host port 5433 (db:down to stop)
pnpm install            # postinstall runs semantic-ui-css-patch
pnpm dev                # concurrently: Vite on :3000 + dotnet watch API on :5199, opens the browser once /health answers
pnpm dev:kill           # force-stop leftover dotnet watch / vite / concurrently processes
pnpm build              # dotnet build Kunden.sln + tsc --noEmit && vite build
```

- API alone: `pnpm dev:api` (Swagger at http://localhost:5199/swagger, health at `/health`). Web alone: `pnpm dev:web`.
- Migrations: `dotnet tool restore` (dotnet-ef 10), then `dotnet ef migrations add <Name> -p api/Kunden.Persistence -s api/Kunden.Api`. They are applied automatically on API startup (`Database.MigrateAsync()` in `Program.cs`). EF 9+ refuses to migrate if the model changes between builds, so `HasData` seed values must be static (fixed GUIDs, no `DateTime.Now`).
- Dev config lives in `api/Kunden.Api/appsettings.Development.json`: `KundenConnectionString` and the JWT signing key `AppSettings:Token`. IdentityModel 8 requires ≥64 bytes for HS512.
- The client reads `VITE_API_URL` (see `web/.env.example`), defaulting to `http://localhost:5199/api`.
- There are no tests (backend or frontend).

CI (Azure DevOps, triggers on `main` and `Dev`): `KundenApi-azure-pipelines.yml` runs `dotnet build` with the .NET 10 SDK; `KundenClient-azure-pipelines.yml` runs `pnpm install --frozen-lockfile && pnpm --filter web build` on Node 24.

## Backend architecture (`api/`)

Project dependency chain: `Kunden.Api` → `Kunden.Core` → `Kunden.Persistence` → `Kunden.Domain`.

- **Kunden.Domain**: entities (`Customer`, `CustomerAdress`, `CustomerRate`, `User`) and DTOs. Customers are keyed by a `Guid IRN`.
- **Kunden.Persistence**: `KundenDataContext` (EF Core + Npgsql), migrations, seed data (`ModelBuilderExtensions.Seed`), and a generic repository `IAsyncRespository<T>` / `BaseRepository<T>` (note the misspelling "Respository" in the type name) plus `ICustomerRepository` for customer-specific queries. Repository writes do not swallow errors: `UpdateAsync` returns `false` when the row does not exist (0 rows affected), and the update/delete commands return `bool` so controllers answer 404; any other database error is a 500. Registered in `PersistenceServiceRegistration`.
- **Kunden.Core**: application logic as MediatR vertical slices, one folder per feature (`Customers/`, `CustomersRates/`, `CustomerSearch/`, `Users/`, `Authentication/`). Each file (e.g. `Customers/Create.cs`) is an outer class containing a nested `Command` (`IRequest<...>`) and its handler. MediatR is pinned to 12.x: later versions are commercially licensed. A void `IRequest` handler returns `Task`, not `Task<Unit>`. Validators are FluentValidation `AbstractValidator`s in sibling `*Validator.cs` files. There is no AutoMapper: mapping is hand-written in a static `XMapper` class next to each DTO (`CustomerMapper.ToDto` in `Core/Dtos/CustomerDto.cs`, `CustomerSearchMapper.ToResult`, `UserMapper.ToEntity` in Domain). Read mappers are `Expression<Func<Entity, Dto>>` meant for `.Select(...)`, so EF projects in SQL with no `Include`. `Result<T>` (`Core/Result.cs`) is the success/failure wrapper.
- **Kunden.Api**: thin controllers that inherit `Shared/BaseController` and just `Mediator.Send(...)`. `BaseController.HandleResult` maps `Result<T>` to 200/404/400; only some controllers use it, others return `Ok(...)` directly. `Shared/AppServiceRegistration` wires MediatR, validators, and the pipeline behaviors (`ValidationBehaviour` throws `ValidationException` on failures, which surfaces as a 500; then `LoggingBehaviour`; both use the MediatR 12 signature `Handle(request, next, cancellationToken)`). MediatR/validators are scanned from the `Kunden.Core` assembly, so new handlers/validators there are picked up automatically.

Adding a feature typically means: entity/DTO in Domain → `DbSet` + migration in Persistence (if needed) → command/handler (+ validator) in Core → controller action in Api → `agent.ts` entry + store method on the client.

Other details:
- Controllers use `[Route("api/[controller]")]`; action routes are often `nameof(Action)` (e.g. `GET api/customers/GetAll`, `GET api/customersearch/Search`).
- JSON: custom `DateOnlyConverter("yyyy/MM/dd")` and `ReferenceHandler.IgnoreCycles`.
- Auth: `Login` issues an HMAC-SHA512 JWT signed with `AppSettings:Token`; passwords stored as HMAC hash + salt. JWT bearer authentication middleware is **not** configured and no endpoints use `[Authorize]`, so the token is currently not validated server-side.
- `Program.cs` sets `Npgsql.EnableLegacyTimestampBehavior`, so the domain `DateTime`s (Unspecified kind) map to `timestamp without time zone`.
- CORS allows only `http://localhost:3000` (Vite uses `strictPort` on 3000 for this reason).

## Frontend architecture (`web/src`)

- Stack: Vite 8 (`vite.config.ts`; CSS minification is off because semantic-ui-css has selectors lightningcss rejects), React 17, react-router-dom v5 (`Switch`/`Route`, custom `history` exported from `index.tsx`), MobX + mobx-react-lite, Semantic UI React, Formik + Yup, axios, react-toastify. A React 18 migration was reverted (PR 60), so stay on React 17 / router v5 APIs unless doing that migration deliberately.
- `app/api/agent.ts`: the single axios client. `baseURL` comes from `VITE_API_URL`, attaches the bearer token from `commonStore`, adds an artificial 1s delay to every response, and flattens 400 `errors` objects into thrown arrays.
- `app/stores/`: MobX class stores (`makeAutoObservable`, `runInAction` after awaits) aggregated in `store.ts` and accessed via `useStore()`. Components are wrapped in `observer`.
- `app/models/`: TS types mirroring API DTOs. `app/common/form/`: Formik-bound input wrappers (`KundenTextInput`, etc.).
- `features/`: page components by area; routes are defined in `app/layout/App.tsx` (`/` is the home page, everything else renders under the `Menu`).
