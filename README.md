# Groomers Smart School

A Next.js 15 App Router prototype for a thoughtful, role-aware school attendance experience. The original standalone HTML screens remain in place as design references.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The portal uses clearly labeled sample data; edits and scans in this prototype are not persisted.

## Supabase setup

Copy `.env.example` to `.env.local`, set the Supabase project URL and anon key, then apply the migrations in `supabase/migrations/` in filename order using the Supabase CLI or SQL editor. Never expose a service-role key in a browser bundle. Before production, connect Supabase Auth, assign user roles, and review the RLS policies against the school's parent/student access rules.

The attendance integrity migration adds unique event IDs and an authenticated `record_attendance` RPC. It uses each school's timezone for the attendance date, returns explicit duplicate outcomes, enforces same-school class references, and reserves notification status changes for trusted server-side integrations. The app UI does not call this RPC yet; the scanner and related pages remain demo-only until authentication and Supabase-backed data access are connected.

## Prototype integrations

- Login and password reset screens are demo interactions, not connected to Supabase Auth yet.
- QR scanning requests camera access and recognizes sample roster IDs only.
- CSV import/export and browser print are local demonstrations.
- SMS and WhatsApp screens prepare previews; a delivery provider and consent-aware contact workflow are not configured.
- The database migration defines the initial multi-school schema and staff-focused row-level security policies.
