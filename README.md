# Kunden

*Kunden* is German for "customers". It's a customer-management web app built around a customer profile: identity documents, address and a rating history. It has a .NET Web API and a React single-page client.

This repository is a showcase. It started as a 2022 project and was modernized in 2026 to run on current, supported technology. This README covers where it came from, what changed, and what the app does today.

## How it started (2022)

Kunden began on March 1, 2022, as two projects in one Azure DevOps repository: an ASP.NET Core API and a Create React App client. Over the next six months it grew through 63 pull requests merged into a `Dev` branch, with Azure Pipelines building both apps on every merge.

Milestones from that period:

- **March 2022:**
  - API and client scaffolding, refactored to a clean, layered architecture with MediatR pipeline behaviors.
  - Registration and login with JWTs, plus logout.
  - The customers table with CRUD logic, seed data and the client-side customer list.
  - MobX state, toast notifications, client-side error handling, and the first name search.
- **April 2022:** UI refinement of the login, register and home screens, deleting customers, and the first customer form.
- **May 2022:** address validation, create and update from the form, sorting options for the list, and date formatting fixes.
- **June 2022:**
  - Customer ratings (a star score with comments), the average rating shown in search results, and the rating history on the customer form.
  - YAML pipeline definitions.
  - The team also attempted a React 18 migration, then reverted it.
- **August 2022:** a UI redesign, followed by a round of general fixes. Development stopped there.

The original stack:

| Layer | 2022 |
|---|---|
| API | ASP.NET Core 6 (controllers), MediatR 10, AutoMapper 11, FluentValidation 10 |
| Database | SQLite through EF Core 6, with 5 incremental migrations |
| Client | Create React App (react-scripts 5), React 17, TypeScript 4, MobX, Semantic UI |
| Tooling | npm, Azure Repos and Azure Pipelines (Windows build agent) |

## Where it is now (2026)

By 2026 the project no longer ran: .NET 6 had reached end of support, and Create React App was deprecated. The modernization moved every layer to current tooling while keeping the application's architecture and behavior intact.

| Layer | 2022 | 2026 |
|---|---|---|
| Runtime | .NET 6 | **.NET 10** |
| Database | SQLite file | **PostgreSQL 18** in a local container (Podman Compose) |
| Migrations | 5 SQLite migrations | One clean PostgreSQL baseline |
| Mapping | AutoMapper | **Hand-written mappers**: EF projections that build DTOs in SQL. This removed a dependency with known vulnerabilities and a commercial license on newer versions |
| Mediator | MediatR 10 | MediatR 12 (the last Apache-licensed line) |
| Client build | Create React App | **Vite 8** |
| React | 17 (a 2022 move to 18 was reverted) | **React 18** with `createRoot`, plus mobx-react-lite 4. React 19 is held back by Semantic UI React, which still relies on an API that 19 removed |
| Packages | npm, one project per folder | **pnpm workspace**: one command starts the database-backed API and the client together |
| Layout | Projects at the repository root | `api/` (four .NET projects) and `web/` (client) |
| CI | Azure Pipelines | Removed; the project is now developed locally |

The upgrade also surfaced and fixed real bugs:

- **Writes that failed silently.** The repository layer swallowed every database error, so a failed create or update still answered `200 OK`. Failures now surface: constraint violations return an error, and updating a record that doesn't exist returns `404`.
- **Deletes of unknown records.** Deleting a customer or rating that doesn't exist crashed with a `500`. It now returns `404`.
- **Customers without an address.** Under the upgraded mapping library, opening such a customer threw an exception. The new mapper returns empty address fields instead.
- **Blank screens after the move to Vite.** The date-picker package resolved to a bundle that the new tooling handed to React as a plain object, which blanked the edit form and the rating dialog. It now resolves to the package's ES module build.
- **Every button area clickable.** The delete action only responded to clicks on the icon itself, not the whole button.

## Features

The app's interface is in Spanish.

### Accounts
- **Sign-up and sign-in** from the landing page, with name, birth date, sex, email and password. Passwords are stored as salted HMAC-SHA512 hashes.
- Sign-in issues a **JWT** that the client attaches to every request. The API doesn't enforce authentication on its endpoints yet.

### Customers (*Clientes*)
- **Customer list** shown as cards with RFC, INE and CURP (Mexican tax, voter and population ID numbers). The list can be **sorted** by first name, last name, INE, RFC, CURP or birth date.
- **Create and edit** customers in a tabbed form:
  - **General:** name, the three IDs and birth date.
  - **Address:** street lines, city, state and a five-digit postal code.
  - **Ratings:** the customer's rating history (edit mode only).

  The form validates required fields, the postal code format, and warns before you leave with unsaved changes.
- **Delete** a customer after confirmation. Their address and ratings are removed with them.

### Ratings (*Calificaciones*)
- **Rate a customer** from their card: pick a date (no future dates), give one to five stars, and add a comment (20–255 characters).

### Search (*Buscador*)
- **Search customers by name.** Several keywords can be combined, and each matches first or last names.
- Results show each customer's **average rating** as stars, calculated in the database.

### Not finished
- The **Dashboard**, **Company** and **Configuration** pages exist as routes but are still empty placeholders.
- Updating a user's profile and resetting a password have API endpoints with no real implementation behind them yet.

## Architecture

- **API (`api/`)** has four projects:
  - `Kunden.Api`: thin controllers.
  - `Kunden.Core`: the application logic, written as MediatR request/handler pairs, one folder per feature, with FluentValidation validators running in a pipeline behavior.
  - `Kunden.Persistence`: EF Core, a generic repository, and the migrations, which are applied automatically at startup.
  - `Kunden.Domain`: the entities.
- **Client (`web/`)** is a React single-page app with MobX stores, a single Axios API client, Formik and Yup forms, and Semantic UI components.

## Credits

The original 2022 version was built by **Gerardo Aguilar** together with **Francisco Gonzalez ([@PacoRivera13](https://github.com/PacoRivera13))**.
