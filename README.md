# HorseBees

An enquiry-first travel website built with Next.js. The homepage is an animated
coastal travel story; the shared navigation, service, about, news, enquiry, and
admin routes remain part of the application. Supabase is optional for local
homepage development.

## Requirements

- Node.js 20.9 or newer (Node.js 24 LTS was used for this setup)
- npm
- Supabase project URL and publishable key only when configuring future Supabase features

## Setup

From the project directory in PowerShell:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Add the values you need to `.env.local`. Supabase and WhatsApp values are optional for local homepage development:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_SITE_URL=
```

`.env.local` is ignored by Git. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable or client-side code.

## Run

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The homepage renders without Supabase environment values.

## Supabase migration

The Supabase CLI project was initialized with CLI 3.7.0. Running the local Supabase stack requires Docker Desktop:

```powershell
npx --yes supabase@3.7.0 start
npx --yes supabase@3.7.0 migration up
```

Use the local URL and publishable key printed by the CLI in `.env.local`. For a hosted project, link the intended project and review the pending migration before applying it with the Supabase CLI.

## Checks

```powershell
npm run lint
npm run typecheck
npm run build
```

## Project notes

- The header, menu, footer, and navigation labels are shared across routes.
- The homepage story is implemented in
  `src/components/sections/CoastalExperience.tsx` with scoped styles in
  `CoastalExperience.module.css`. It uses the self-hosted Inter variable font,
  reduced-motion fallbacks, and lazy desktop-only video loading.
- Use `data-navbar-theme="light"` for a light-colored nav over dark surfaces and `"dark"` for a dark-colored nav over light surfaces.
- The fixed WhatsApp button appears only when `NEXT_PUBLIC_WHATSAPP_NUMBER` contains a valid international number.
- Contact details and social links are placeholders to replace with client-approved values.
- See [PROJECT.md](./PROJECT.md) for stack versions, conventions, assumptions, and the phase roadmap.
