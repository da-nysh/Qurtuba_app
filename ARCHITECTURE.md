# Architecture

## Initial Stack

- Frontend: Next.js App Router with TypeScript
- Styling: Tailwind CSS
- Backend: Supabase
- Database: PostgreSQL
- Authentication: Supabase Auth
- File Storage: Supabase Storage
- Search: PostgreSQL full-text search
- Hosting: Vercel
- Access Control: PostgreSQL Row Level Security

## Application Structure

- Public website and student experiences use server components where possible.
- Interactive players, menus, forms, and dashboards use focused client components.
- UI components remain separate from data access and business rules.
- Server actions and route handlers validate authorization before mutations.
- Database policies provide the final enforcement boundary.
- Supabase service-role credentials remain only on the server.

## Multilingual Model

- Supported locales: `ur`, `ar`, and `en`.
- Locale URLs use `/ur`, `/ar`, and `/en`.
- Interface locale and content language remain independent.
- Each original content record has separate translation records.
- The database stores locale, direction, and translated fields for UI and content.
- RTL styles are enabled for Urdu and Arabic; English uses LTR.

## Data Model Principles

- Use stable relational identifiers and normalized taxonomy records.
- Reuse lectures, playlists, books, articles, media, and people records.
- Keep publication status and content access independent.
- Store draft, review, approval, publication, and archive timestamps explicitly.
- Record important administrative mutations in an append-only audit table.

## Publishing and Access

- Publishing workflow: Draft -> In Review -> Approved -> Published -> Archived.
- Access levels: Public, Registered, Enrolled, and Restricted.
- Q&A submissions: Pending -> Under Review -> Assigned -> Answered -> Published.
- Publishing permission is never inferred from content authorship.
- Private media and restricted resources must use protected storage access.

## Security Requirements

- Supabase RLS policies protect public and private resources.
- Uploads are restricted by media type, size, and authenticated role.
- Student records and private account data are not exposed by public queries.
- Secrets are stored only in server environment variables.
- Authentication routes, role changes, moderation actions, and publishing actions are audited.

## Repository Conventions

- `src/app`: routes and layouts
- `src/components`: reusable UI and feature components
- `src/lib`: configuration, data access, validation, and shared utilities
- `src/types`: shared TypeScript types
- `supabase/migrations`: database schema and RLS policies
- `public`: static brand and default media assets
