# Project: Field Notes Travel

## Summary

An enquiry-first travel website. The current delivery is a polished, deployable shell: shared navigation, accessible menu, footer, scroll and route transitions, design tokens, placeholder routes, and a temporary Supabase connection check. There are no homepage content sections, forms, payments, public accounts, or admin UI in this phase.

**Current status: Phase 2 done.**

## Enquiry-first rules

- The website generates travel enquiries; it does not accept payments.
- There are no public user accounts. `/admin` is a placeholder route, not an admin application.
- Future enquiry submissions should be validated and handled server-side. Do not expose private lead data through public APIs or tables.
- `site_settings` is the only public-readable table in this foundation. Its row-level security policy permits `SELECT` only; no public write policy is defined.
- Use only the Supabase publishable key in browser code. Never use or expose a secret/service-role key in a browser bundle, `NEXT_PUBLIC_` variable, or committed file.
- Do not add analytics, CAPTCHA, animation, or other packages without confirming they are needed.

## Stack and versions

| Technology           | Version                                                 |
| -------------------- | ------------------------------------------------------- |
| Next.js              | 16.5.3                                                  |
| React / React DOM    | 19.3.1                                                  |
| TypeScript           | 6.0.3                                                   |
| Tailwind CSS         | 4.3.5                                                   |
| ESLint               | 9.39.5                                                  |
| `eslint-config-next` | 16.5.3                                                  |
| GSAP                 | 3.15.1                                                  |
| Lenis                | 1.3.32                                                  |
| Framer Motion        | 15.0.3                                                  |
| Zod                  | 4.6.7                                                   |
| Supabase JS          | 2.120.1                                                 |
| Supabase SSR         | 0.12.7                                                  |
| Prettier             | 3.10.3                                                  |
| Supabase CLI         | 3.7.0 (invoked through `npx`; not a project dependency) |

The CLI and framework versions were checked against current documentation and package compatibility metadata. TypeScript 6.0.3 is used because `eslint-config-next` 16.5.3 declares TypeScript support below 6.1. ESLint 9.39.5 is retained because the Next.js React and accessibility plugins currently declare peer support through ESLint 9, not ESLint 10. Node.js 24.19.0 was used locally; Next.js requires Node.js 20.9 or newer.

## Structure

```text
src/
  app/                      App Router routes, root layout, styles, template
  components/
    layout/                 Navbar, MenuOverlay, Footer, PageTransition, scrolling
    sections/               Reserved for future homepage sections
    ui/                     Button, IconButton, Input, Textarea, Checkbox, Select
  lib/
    supabase/               Browser/server clients, types, session refresh
    constants.ts            Site name and main navigation
    utils.ts                Shared class-name helper
    validators.ts           Shared Zod validators
  proxy.ts                  Next.js 16 session-refresh proxy
supabase/
  migrations/               Database migrations
public/
  images/                   Client photography will be added here
```

Routes: `/`, `/about`, `/services`, `/news`, `/plan-your-trip`, `/thank-you`, and `/admin`. The root `not-found.tsx` provides the framework's 404 page.
The App Router's `src/app/template.tsx` delegates its route transition to `src/components/layout/PageTransition.tsx`.

## Design and token rules

- `src/app/globals.css` is the single source for the CSS custom properties and Tailwind theme mapping.
- Current placeholder colors: cream `#FCF8EE`, indigo `#241B5E`, sky `#4FA3D1`, white, and muted divider line.
- Manrope 300–600 is loaded using `next/font`; retain a system sans-serif fallback.
- Use the defined fluid display/heading/body/label sizes, spacing scale, image/pill radii, and motion duration/easing tokens. Add a named token when a reusable value is missing instead of introducing a one-off design value.
- Maintain visible keyboard focus, 44px minimum interactive targets, and reduced-motion behavior.
- Sections on dark backgrounds opt into inverse fixed navigation with `data-navbar-theme="dark"`. Light is the default.

## Conventions

- Use App Router Server Components by default; add `"use client"` only for browser APIs and interactive state.
- Use `next/link` for internal navigation.
- Next.js 16 uses `src/proxy.ts`, not `middleware.ts`. Session refresh is limited to requests with a Supabase auth cookie.
- Keep server-only behavior and credentials out of browser modules. Use `@supabase/ssr` clients for browser and server contexts.
- Keep components typed, keyboard-operable, and appropriately labelled. Respect reduced motion in both CSS and animation libraries.
- Use conventional commits. Do not push commits without an explicit request.

## Environment

Copy `.env.example` to `.env.local`; the latter is ignored by Git.

| Variable                               | Purpose                                             |
| -------------------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Supabase project URL                                |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key                            |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`          | International WhatsApp number, digits or `+` prefix |
| `NEXT_PUBLIC_SITE_URL`                 | Canonical site URL                                  |

The home-page connection check shows the connected state only after the environment is filled and the migration is applied. No live Supabase credentials were supplied during this setup, so a live connection could not be verified yet.

## Assumptions

- “Field Notes Travel” is a temporary project name; replace it with the client's approved brand.
- Manrope is a placeholder geometric sans choice, pending brand review.
- Contact email, phone numbers, Instagram/LinkedIn destinations, and the seeded address are placeholders. Replace them before launch.
- The foundation migration seeds a reserved example phone number and `hello@example.com`; these are not client contact details.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is not present until the client supplies it, so the floating action remains hidden until configured.
- The project lives under OneDrive. File sync can contend with `node_modules`, build output, and Git; move the repository outside OneDrive if installs or builds become unreliable.
- The requested live Supabase check cannot report success until valid environment values are added and the migration is applied to that project.

## Phases 0–9

| Phase | Scope                                                               | Status   |
| ----- | ------------------------------------------------------------------- | -------- |
| 0     | Scope and enquiry-first product rules                               | Done     |
| 1     | Next.js foundation, tooling, and versioned docs                     | Done     |
| 2     | Editorial shell, navigation, tokens, Supabase foundation            | **Done** |
| 3     | Homepage editorial sections and scroll narrative                    | Next     |
| 4     | About and services content                                          | Planned  |
| 5     | News content and detail pages                                       | Planned  |
| 6     | Plan-your-trip enquiry flow and thank-you experience                | Planned  |
| 7     | Server-side lead storage, validation, and operational notifications | Planned  |
| 8     | Admin/CMS decisions, SEO, and content handoff                       | Planned  |
| 9     | Responsive/accessibility/performance QA and deployment              | Planned  |

### Exact next step: Phase 3

Build the homepage's editorial hero and first scroll-driven story sections in `src/components/sections/`, using client-supplied photography and approved brand direction. Keep it enquiry-focused, provide a clear path to `/plan-your-trip`, and use `data-navbar-theme="dark"` on any section that needs the inverse header treatment.
