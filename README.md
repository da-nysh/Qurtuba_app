# Qurtuba Institute

## Local development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/en`.

## Environment

Copy `.env.example` to `.env.local` and provide:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

Do not add a Supabase service-role key to this project or expose it to browser code.

## Supabase migrations

The SQL migrations are in `supabase/migrations/`.

Apply them in numeric order to a Supabase project:

1. `001_qurtuba_core.sql`
2. `002_learning_and_cms.sql`
3. `003_engagement_and_institutions.sql`
4. `004_workflow_storage_and_search.sql`

After applying migrations, configure an auth redirect URL to:

```text
http://localhost:3000/auth/callback
```

Use the same callback path with the deployed public site URL for production.

## Validation

```powershell
npm test
npm run lint
npm run typecheck
npm run build
```
