# Field Notes Travel

An enquiry-first travel website shell built with Next.js. This phase contains the shared layout and navigation, design tokens, placeholder routes, and Supabase connection check; homepage editorial sections are intentionally not included yet.

## Requirements

- Node.js 20.9 or newer (Node.js 24 LTS was used for this setup)
- npm
- Supabase project URL and publishable key for a live connection check

## Setup

From the project directory in PowerShell:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Fill in `.env.local` with the values for your Supabase project and WhatsApp number:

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

Open [http://localhost:3000](http://localhost:3000). Without Supabase environment values, the home page shows that Supabase is not configured. Once values are set and the foundation migration is applied, the temporary home-page check reads `site_settings` and reports the connection.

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
- Dark-background sections can opt into a contrasting header by setting `data-navbar-theme="dark"` on the section element; sections without it use the light header style.
- The fixed WhatsApp button appears only when `NEXT_PUBLIC_WHATSAPP_NUMBER` contains a valid international number.
- Contact details, social links, and the travel brand name are placeholders to replace with client-approved values.
- See [PROJECT.md](./PROJECT.md) for stack versions, conventions, assumptions, and the phase roadmap.
