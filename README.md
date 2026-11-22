# Shubham Digital Hub

A responsive React + TypeScript + Vite portfolio and project catalog backed by Supabase. Projects, categories, settings, published listings, downloads and administrator-managed assets are stored in Supabase; no project records are hardcoded into the UI.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS-compatible custom design tokens/styles, Lucide icons, Framer Motion
- Supabase Auth, Postgres with RLS, private Supabase Storage bucket
- Vercel SPA rewrites and response headers

## Configure Supabase

The connected Supabase project already has the schema and policies applied through the Supabase integration. The matching SQL source is in `supabase/migrations/202611220001_shubham_digital_hub.sql`. Do not apply it a second time to the already-provisioned database; use it as the schema reference for a fresh project.

Set these values for a fresh Vite deployment:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

The Vite config also maps the Vercel-connected `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` names for this workspace. Never add a service-role/secret key to browser environment variables.

The migration creates `app-files` as a private bucket with a 100 MB per-file limit. It only allows safe image and Android APK MIME types. Public visitors can request signed URLs only for files attached to published projects. Admin mutations require an authenticated account whose protected `profiles.role` is `admin`.

### First administrator

1. Create the owner's email/password account using Supabase Auth user management; public registration is intentionally not part of the app.
2. In the Supabase SQL editor, run this trusted-owner-only statement, replacing the email with the exact account email:

```sql
update public.profiles set role = 'admin' where email = 'owner@example.com';
```

The profile row is created by the database trigger. The `profiles` RLS policy prevents users from promoting themselves. Do not expose service credentials to the browser. Sign in at `/admin` after promotion. No visitor signup route exists.

## Run locally and deploy

Install dependencies with `pnpm install`, then use `pnpm dev` for local development. `pnpm build` runs the TypeScript check and creates the Vite production bundle in `dist/`. Import the repository into Vercel; the included `vercel.json` rewrites client-side routes to the SPA entry point and applies baseline security headers. Configure the two `VITE_` variables in Vercel for the deployment environments.

## Routes

`/`, `/projects`, `/apps`, `/websites`, `/ai-tools`, `/games`, `/bots`, `/project/:slug`, `/about`, `/contact`, `/privacy`, `/admin`, `/admin/projects`, `/admin/categories`, `/admin/analytics`, `/admin/settings`.

Admin access is enforced twice: the UI verifies the authenticated account's protected role, and database/storage writes are independently restricted by RLS. Published APKs are downloaded through short-lived signed storage URLs after the database RPC records a valid download.
