# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Kunden is a customer-management app: an ASP.NET Core 6 Web API (`Kunden.sln`) plus a Create React App TypeScript client (`kunden.web/`). User-facing strings and error messages are in Spanish.

## Commands

Backend (run from repo root):

```bash
dotnet build Kunden.sln
dotnet watch run --project Kunden.Api/Kunden.Api.csproj   # API on http://localhost:5199, Swagger at /swagger
dotnet tool restore                                        # installs dotnet-ef 6.0.2 from .config/dotnet-tools.json
dotnet ef migrations add <Name> -p Kunden.Persistence -s Kunden.Api
```

Migrations are applied automatically on API startup (`Database.MigrateAsync()` in `Program.cs`); there is no need to run `dotnet ef database update`. The dev DB is SQLite (`kunden.db`, connection string `KundenConnectionString` in `appsettings.Development.json`).

There are no .NET test projects yet.

Frontend (from `kunden.web/`):

```bash
npm install        # postinstall runs semantic-ui-css-patch
npm start          # http://localhost:3000
npm run build
npm test -- --watchAll=false                 # CRA/Jest; single test: npm test -- -t "name" or a path pattern
```

CI (Azure DevOps, triggers on `main` and `Dev`): `KundenApi-azure-pipelines.yml` builds the solution with VSBuild; `KundenClient-azure-pipelines.yml` runs `npm install && npm run build` on Node 16 when `kunden.web/` changes.

## Backend architecture

Project dependency chain: `Kunden.Api` → `Kunden.Core` → `Kunden.Persistence` → `Kunden.Domain`.

- **Kunden.Domain**: entities (`Customer`, `CustomerAdress`, `CustomerRate`, `User`) and DTOs. Customers are keyed by a `Guid IRN`.
- **Kunden.Persistence**: `KundenDataContext` (EF Core + SQLite), migrations, seed data (`ModelBuilderExtensions.Seed`), and a generic repository `IAsyncRespository<T>` / `BaseRepository<T>` (note the misspelling "Respository" in the type name) plus `ICustomerRepository` for customer-specific queries. Registered in `PersistenceServiceRegistration`.
- **Kunden.Core**: application logic as MediatR vertical slices, one folder per feature (`Customers/`, `CustomersRates/`, `CustomerSearch/`, `Users/`, `Authentication/`). Each file (e.g. `Customers/Create.cs`) is an outer class containing a nested `Command` (`IRequest<...>`) and its handler. Validators are FluentValidation `AbstractValidator`s in sibling `*Validator.cs` files. AutoMapper profiles are in `Core/MappingProfiles.cs`; `Result<T>` (`Core/Result.cs`) is the success/failure wrapper.
- **Kunden.Api**: thin controllers that inherit `Shared/BaseController` and just `Mediator.Send(...)`. `BaseController.HandleResult` maps `Result<T>` to 200/404/400; only some controllers use it, others return `Ok(...)` directly. `Shared/AppServiceRegistration` wires MediatR, AutoMapper, validators, and the pipeline behaviors (`ValidationBehaviour` throws `ValidationException` on failures, then `LoggingBehaviour`). MediatR/validators are scanned from the `Kunden.Core` assembly, so new handlers/validators there are picked up automatically.

Adding a feature typically means: entity/DTO in Domain → `DbSet` + migration in Persistence (if needed) → command/handler (+ validator) in Core → controller action in Api → `agent.ts` entry + store method on the client.

Other details:
- Controllers use `[Route("api/[controller]")]`; action routes are often `nameof(Action)` (e.g. `GET api/customers/GetAll`, `GET api/customersearch/Search`).
- JSON: custom `DateOnlyConverter("yyyy/MM/dd")` and `ReferenceHandler.IgnoreCycles`.
- Auth: `Login` issues an HMAC-SHA512 JWT signed with `AppSettings:Token`; passwords stored as HMAC hash + salt. JWT bearer authentication middleware is **not** configured and no endpoints use `[Authorize]`, so the token is currently not validated server-side.
- CORS allows only `http://localhost:3000`.
- Seed data uses `Guid.NewGuid()` in `HasData`, so `dotnet ef migrations add` will emit spurious seed updates; review generated migrations.

## Frontend architecture (`kunden.web/src`)

- Stack: React 17, react-router-dom v5 (`Switch`/`Route`, custom `history` exported from `index.tsx`), MobX + mobx-react-lite, Semantic UI React, Formik + Yup, axios, react-toastify. A React 18 migration was reverted (PR 60), so stay on React 17 / router v5 APIs unless doing that migration deliberately.
- `app/api/agent.ts`: the single axios client. Hardcodes `baseURL = http://localhost:5199/api`, attaches the bearer token from `commonStore`, adds an artificial 1s delay to every response, and flattens 400 `errors` objects into thrown arrays.
- `app/stores/`: MobX class stores (`makeAutoObservable`, `runInAction` after awaits) aggregated in `store.ts` and accessed via `useStore()`. Components are wrapped in `observer`.
- `app/models/`: TS types mirroring API DTOs. `app/common/form/`: Formik-bound input wrappers (`KundenTextInput`, etc.).
- `features/`: page components by area; routes are defined in `app/layout/App.tsx` (`/` is the home page, everything else renders under the `Menu`).
