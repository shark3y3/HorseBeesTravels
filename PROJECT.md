# Project: HorseBees

## Summary

An enquiry-first travel website. The current delivery includes the shared navigation, accessible menu, footer, scroll and route transitions, design tokens, and the completed editorial homepage: Hero, About, Stats, Services Intro, Pinned Services, Global Presence, and News. The temporary Supabase check was removed from the homepage. There are no forms, payments, public accounts, or admin UI in this phase.

**Current status: Phase 4 done.**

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
| Sharp                | 0.35.6                                                   |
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
    sections/               Homepage sections, the lazy globe, and small client animators
    ui/                     Button, IconButton, Input, Textarea, Checkbox, Select
  lib/
    data/                   Typed placeholder services, offices, globe countries, and news
    motion/                 Reduced-motion, GSAP context, text splitting, motion tokens
    supabase/               Browser/server clients, types, session refresh
    constants.ts            Brand name and main navigation
    images.ts               Central image manifest used by SiteImage
    utils.ts                Shared class-name helper
    validators.ts           Shared Zod validators
  proxy.ts                  Next.js 16 session-refresh proxy
scripts/
  optimize-images.mjs       Resize gitignored source images and encode WebP
  check-images.mjs          Check manifest assets and compare original/WebP sizes
supabase/
  migrations/               Database migrations
public/
  images/                   WebP photography referenced by the image manifest
assets-original/             Local source images; ignored by Git
```

Routes: `/`, `/about`, `/services`, `/news`, `/plan-your-trip`, `/thank-you`, and `/admin`. The root `not-found.tsx` provides the framework's 404 page.
The App Router's `src/app/template.tsx` delegates its route transition to `src/components/layout/PageTransition.tsx`.

## Homepage content

The homepage order in `src/app/page.tsx` is Hero, About, Stats, Services Intro, Pinned Services, Global Presence, and News. The Footer is rendered by the shared root layout after page content, so it appears on every route. Browser-only animation is kept in client components; content sections remain server components where possible.

- Replace the temporary brand in `src/lib/constants.ts` (`BRAND_NAME`). The navbar, hero, and About label read it from this constant.
- Edit the Hero eyebrow, tagline, and supporting copy in `src/components/sections/Hero.tsx`. `HeroMedia` accepts an optional video source; no hero video is currently supplied.
- Edit the About statement, caption, and `highlights` list in `src/components/sections/About.tsx`. Highlight entries are matched case-insensitively after trailing punctuation is removed.
- Replace the illustrative numbers and labels in the typed `stats` array in `src/components/sections/Stats.tsx`; remove the placeholder note only after figures are approved.
- Edit the four service records (`slug`, `title`, `description`, and image key) in `src/lib/data/services.ts`. Their slugs are passed as the `service` query parameter on the Plan Your Trip links.
- Edit office cards in `src/lib/data/offices.ts`. Add highlighted destinations to `globeCountries` in the same file using world-atlas country IDs. If the 110m topology omits a small country, add a `point` as `[longitude, latitude]`; Singapore is the current point fallback.
- Edit the placeholder news records in `src/lib/data/news.ts`. They use `id`, `slug`, `title`, `category`, ISO date, and `excerpt`; list links currently go to `/news`.
- Footer email, phone numbers, social links, and credit are in `SITE_CONTACT` in `src/lib/constants.ts`.
- Use `SiteImage` and the names in `src/lib/images.ts` for local photography. Update manifest dimensions and alternative text when replacing an image; keep the existing manifest key if a component still uses it.
- The fixed navbar theme is declared per section through `NavbarThemeSection` (`light` or `dark`). Motion values, including the reduced mobile About parallax, are CSS custom properties in `src/app/globals.css`. Service panels pin only above 900px when reduced motion is off; at narrower widths they become stacked panels. GSAP section animations are disabled at widths up to 700px.

## Image optimization

- Keep source photographs in the Git-ignored `assets-original/` folder. `npm run optimize:images` creates same-basename WebP files in `public/images`, limits image width to 2400px, lowers quality as needed toward 400 KiB, and reports before/after sizes. It never removes originals.
- `npm run check:images` validates manifest image availability, prefers a matching WebP when present, and reports original-to-WebP sizes.
- The committed WebP files are already referenced by `src/lib/images.ts`; the original JPEGs remain unchanged in `public/images`. When adding a new image, use a matching base filename and update the central manifest.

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

The temporary home-page Supabase connection check was deleted when the homepage sections were assembled. Supabase setup remains documented here for future server-side features; no live connection is required to render the homepage.

## Assumptions

- “HorseBees” is the current project brand.
- Manrope is a placeholder geometric sans choice, pending brand review.
- Contact email, phone numbers, Instagram/LinkedIn destinations, and the seeded address are placeholders. Replace them before launch.
- The foundation migration seeds a reserved example phone number and `hello@example.com`; these are not client contact details.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is not present until the client supplies it, so the floating action remains hidden until configured.
- The project lives under OneDrive. File sync can contend with `node_modules`, build output, and Git; move the repository outside OneDrive if installs or builds become unreliable.
- Live Supabase connectivity remains unverified because no project credentials were supplied; it is not checked by the homepage.
- Homepage copy and all three stat values remain illustrative placeholders pending approved brand language and verified business figures.
- The available `statsBg` photograph shows an airplane wing above sunset clouds rather than a blue-sky-only image; it is currently darkened for white-text contrast.
- No hero video asset is present, so the optional video slot is unused.
- Services, offices, globe destinations, news records, and footer contact details are typed placeholders pending approved production content and Supabase integration.
- The globe uses the bundled 110m world-atlas topology for a lighter client payload. Singapore is shown and focusable with its data-driven point because that resolution omits its country geometry.
- At widths up to 900px the service panels use a stacked, lightweight reveal instead of a scroll pin; reduced-motion users always get static stacked panels. GSAP section animations do not initialize at widths up to 700px. This is the tested compact-screen fallback for smoother scrolling.
- The latest throttled Lighthouse runs measured mobile performance 68, accessibility 0.96, LCP 1.8s, TBT 3.16s, CLS 0; desktop performance 88, accessibility 0.96, LCP 1.1s, TBT 250ms, CLS 0. Lighthouse identified the mobile “Plan Your Trip” navbar label as its LCP candidate and the desktop hero wordmark as its candidate. Mobile TBT remains a pre-launch optimization item despite the smooth globe and stacked services in browser checks.
- WebP variants were generated from local copies of the current JPEGs; all source JPEGs are retained. New originals should be placed in `assets-original/` before running the optimizer.

## Phases 0–9

| Phase | Scope                                                               | Status   |
| ----- | ------------------------------------------------------------------- | -------- |
| 0     | Scope and enquiry-first product rules                               | Done     |
| 1     | Next.js foundation, tooling, and versioned docs                     | Done     |
| 2     | Editorial shell, navigation, tokens, Supabase foundation            | **Done** |
| 3     | Hero, About, and Stats homepage narrative                            | **Done** |
| 4     | Homepage services, global presence, news, footer, and motion QA      | **Done** |
| 5     | Supabase-backed editorial content and News detail pages              | Planned  |
| 6     | Plan-your-trip enquiry flow and thank-you experience                 | Planned  |
| 7     | Server-side lead storage, validation, and operational notifications | Planned  |
| 8     | Admin/CMS decisions, SEO, and content handoff                       | Planned  |
| 9     | Responsive/accessibility/performance QA and deployment              | Planned  |

### Exact next step: Phase 5

Define and verify the Supabase read model and row-level security for services, offices/destinations, and news; replace the matching typed placeholder arrays with server-side reads without rewriting the current sections; then add `/news/[slug]` pages and connect the news links. Keep the enquiry form out of scope until Phase 6.
