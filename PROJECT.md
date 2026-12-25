# Project: HorseBees

## Summary

An enquiry-first travel website with public editorial pages, a server-side enquiry flow, and a Supabase-backed admin panel for leads and site content.

**Current status: Phase 6B done.**

## Enquiry-first rules

- The website generates travel enquiries; it does not accept payments.
- There is no public sign-up. Admin users are created directly in Supabase and explicitly added to `public.admins`.
- Future enquiry submissions should be validated and handled server-side. Do not expose private lead data through public APIs or tables.
- Public reads are limited by RLS to published services, offices, stats, and posts, plus `site_settings`. Public writes are not granted; admin writes require the `is_admin()` policy.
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
| `@designcodeio/threeui` | 1.2.0 (exact pin; see integrity and review record below) |

The CLI and framework versions were checked against current documentation and package compatibility metadata. TypeScript 6.0.3 is used because `eslint-config-next` 16.5.3 declares TypeScript support below 6.1. ESLint 9.39.5 is retained because the Next.js React and accessibility plugins currently declare peer support through ESLint 9, not ESLint 10. Node.js 24.19.0 was used locally; Next.js requires Node.js 20.9 or newer.

## ThreeUI Command Bar dock

- The desktop-only Command Bar uses `@designcodeio/threeui` exactly at version
  `1.2.0`. Its package-lock integrity is
  `sha512-E6F/+IPfLKYatB5W62H3gK1bp9WYvfO6xuWBaBh8oLVR7fbTeeEwgLqqy7ZPMA0zmDpAy03nKYOIswBXsstL2g==`.
  The package is MIT licensed; the bundled Fragment Mono font is SIL Open Font
  License 1.1. Full texts are in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- Integration record dated 2026-12-25. The user-supplied source SHA-256 values
  could not be verified: the referenced upstream revision was unavailable for
  comparison, and the published bundle's byte metadata reflects JavaScript
  string lengths rather than extracted UTF-8 byte lengths. The embedded font
  did match its supplied SHA-256 and 15,176-byte size.
- The package security review found no external requests, telemetry, dynamic
  code execution, or storage/cookie access. The production client bundle must
  continue to contain no Three.js or WebGL shader modules.
- `npm audit` reported no high or critical findings related to ThreeUI or its
  Three.js aliases. The Next.js 16.5.3 Turbopack analyzer found zero Three.js
  modules in the homepage graph. The dock loads as one desktop-only async JS
  chunk (2,904 bytes gzip) plus its async stylesheet (10,100 bytes gzip); the
  server-rendered homepage does not reference that JS chunk. Production
  browser checks measured CLS 0 on mobile and desktop, and the mobile check
  requested zero dock chunks. The shared homepage JS totals 300,779 bytes gzip
  versus the saved pre-integration 299,796 bytes, a 983-byte increase for the
  shared header eligibility/fallback code.
- The saved pre-integration Lighthouse snapshots (2026-12-22) recorded mobile
  score 85, CLS 0, LCP 901 ms, and desktop score 98, CLS 0, LCP 911 ms. No
  separate mobile-LCP run recorded score 61, CLS 0, LCP 2,863 ms. No
  post-integration Lighthouse score was captured because no Lighthouse CLI is
  installed and adding tools was not approved; browser CLS checks are not a
  substitute for Lighthouse.
- The installed package, Three.js peer, and aliased Three.js directories use
  about 115.34 MiB in `node_modules` (52.16 MiB package, 18.33 MiB peer, and
  44.85 MiB across aliases `three128` and `three165`).
- The original component does not accept the site's brand, navigation items,
  or action links as props/children. The local postinstall patch in
  `scripts/patch-threeui-modern-dock.mjs` therefore pins the expected package
  and source hashes, keeps only the modern DOM/CSS implementation, supplies the
  site's link/action content, and redirects the embedded font to the
  same-origin `public/fonts/fragment-mono.woff2` asset. Keep the patch,
  component subpath import, and stylesheet import together.
- Never upgrade this package automatically. Any version change requires an
  explicit dependency/lockfile update, re-verification of source and license
  integrity, a new security review, a fresh production bundle analysis proving
  there are no Three.js/shader modules, and rerunning lint, typecheck, build,
  audit, and performance checks. Keep the dependency exact-pinned.
- To remove the dock, remove its package dependency and postinstall patch,
  `ThreeUIDockModule`, the dock integration in `Navbar` and
  `PublicSiteChrome`, its scoped rules from `globals.css`, the font asset, and
  the corresponding sections here and in `THIRD_PARTY_NOTICES.md`.

## Structure

```text
src/
  app/                      App Router routes, root layout, styles, template
  components/
    layout/                 Navbar, MenuOverlay, Footer, PageTransition, scrolling
    sections/               Homepage sections, the lazy globe, and small client animators
    ui/                     Button, IconButton, Input, Textarea, Checkbox, Select
  lib/
    content/                Cached, validated, server-only Supabase readers and media URLs
    data/                   Typed placeholder fallbacks, office/globe data, and news
    motion/                 Reduced-motion, GSAP context, text splitting, motion tokens
    supabase/               Browser/server/public clients, database types, session refresh
    constants.ts            Brand name and main navigation
    images.ts               Central image manifest used by SiteImage
    utils.ts                Shared class-name helper
    validators.ts           Shared Zod validators
  proxy.ts                  Next.js 16 session-refresh proxy
  lib/admin/                Admin authorization, audit, schemas, and action state
  app/admin/                 Login and protected admin routes
  components/admin/          Admin shell and forms
scripts/
  optimize-images.mjs       Resize gitignored source images and encode WebP
  check-images.mjs          Check manifest assets and compare original/WebP sizes
  test-rls.mjs              Non-destructive public-role RLS checks
supabase/
  migrations/               Database migrations
public/
  images/                   WebP photography referenced by the image manifest
assets-original/             Local source images; ignored by Git
```

Routes include `/`, `/about`, `/services`, `/news`, `/news/[slug]`, `/plan-your-trip`, `/thank-you`, `/admin/login`, and protected `/admin` management pages. The root `not-found.tsx` provides the framework's 404 page.
The App Router's `src/app/template.tsx` delegates its route transition to `src/components/layout/PageTransition.tsx`.

## Homepage content

The homepage order in `src/app/page.tsx` is Hero, About, Stats, Services Intro, Pinned Services, Global Presence, and News. The Footer is rendered by the shared root layout after page content, so it appears on every route. Browser-only animation is kept in client components; content sections remain server components where possible. Stats, service panels, offices/globe countries, news, and footer settings are read through the cached content layer.

- Replace the temporary brand in `src/lib/constants.ts` (`BRAND_NAME`). The navbar, hero, and About label read it from this constant.
- Edit the Hero eyebrow, tagline, and supporting copy in `src/components/sections/Hero.tsx`. `HeroMedia` accepts an optional video source; no hero video is currently supplied.
- Edit the About statement, caption, and `highlights` list in `src/components/sections/About.tsx`. Highlight entries are matched case-insensitively after trailing punctuation is removed.
- About layout and photo motion are implemented by `src/components/sections/About.tsx`, `src/components/sections/AboutMotion.tsx`, and the `.about*` rules in `src/app/globals.css`. The layout uses named grid areas and puts each frame outside the copy region; the development-only overlap detector checks this safe zone on load and resize. `SplitText` in `src/lib/motion/SplitText.tsx` preserves the full accessible statement and marks individual words as hidden to assistive technology. `SiteImage` and `IMAGE_MANIFEST` provide local images. Before this redesign, the photo gallery was absolutely positioned over the statement and frames moved independently of the copy.
- Change photo sizing and motion only in `src/lib/data/about-layout.ts` (`ABOUT_PHOTO_LAYOUT`): `width`, `aspectRatio`, and `slot` control the frame; `entryDirection`, `startOffset`, `compactStartOffset`, `startScale`, `endScale`, `startOpacity`, and `clipReveal` control entrance; `parallaxPercent` and `staggerDelay` control the inner image movement and entrance timing. `sizes` is the per-slot responsive Next Image hint. Keep the existing image names to use the manifest entries.
- About typography and image overscan are CSS custom properties in `src/app/globals.css`: `--about-statement-size` is `clamp(2.1rem, 4.5vw, 4.5rem)`, with line-height `1.1`, weight `300`, letter-spacing `-0.02em`, and a maximum width of `min(52rem, 58vw)` on desktop. `--accent-text-cream` (`#1F6688`) is the text-safe blue on `--cream` (`#FCF8EE`): contrast is 5.97:1 versus 2.64:1 for the decorative `--sky` (`#4FA3D1`). The new token is used for statement highlights, label, and caption.
- Once migrations `0002_content.sql` and `0003_seed.sql` are applied, edit services, offices, stats, and posts in Supabase; `src/lib/data/` remains the typed fallback used when a read fails. Services use `slug`, `title`, `summary`, `description`, `image_key`, `sort_order`, and `is_published`; `image_key` must match a key in `src/lib/images.ts`. Service slugs populate `/plan-your-trip?service=<slug>`.
- Office cards use `name`, `city`, `country`, `country_code`, `address`, `email`, `phone`, `sort_order`, and `is_published`. Office `country_code` and `site_settings.highlighted_countries` use ISO 3166-1 numeric country IDs as three-character strings; edit the latter array to highlight destinations on the globe. Keep globe fallback points in `src/lib/data/offices.ts` for countries omitted by the 110m topology; Singapore is the current point fallback.
- News rows link to `/news/[slug]`; `/news?page=<number>` displays 10 posts per page. Add article text as plain text paragraphs separated by blank lines. Store `cover_path` as an object path inside the `site-media` bucket, not a full URL.
- `src/lib/data/services.ts`, `offices.ts`, `stats.ts`, and `news.ts` define the fallback content. Edit them when changing the offline/error state; edit Supabase rows for normal content updates.
- Footer email, phone numbers, social links, and credit are in `SITE_CONTACT` in `src/lib/constants.ts`.
- Use `SiteImage` and the names in `src/lib/images.ts` for local photography. Update manifest dimensions and alternative text when replacing an image; keep the existing manifest key if a component still uses it.
- The fixed navbar theme is declared per section through `NavbarThemeSection` (`light` or `dark`). Motion values are CSS custom properties in `src/app/globals.css`. About keeps its photo slide-in on compact screens with smaller configured offsets and disables parallax at widths up to 1100px and on coarse pointers; other GSAP section animations remain disabled at widths up to 700px. Service panels pin only above 900px when reduced motion is off; at narrower widths they become stacked panels.

## Supabase content

### Schema and access

- `0001_foundation.sql` creates the singleton `site_settings` row and was applied manually in the Supabase SQL editor.
- `0002_content.sql` creates `admins`, `services`, `offices`, `stats`, and `posts`; extends settings; adds timestamp triggers, indexes, RLS policies, and the public `site-media` bucket. `offices` and `stats` also have `created_at` and `updated_at` so they use the shared timestamp trigger.
- `0003_seed.sql` inserts marked placeholder services, offices, stats, settings, two published posts, and one unpublished post. Seed statements use `ON CONFLICT DO NOTHING`.
- Public roles can select published content and settings. The `admins` table has no API grants or policies. Content writes require an authenticated user and an `is_admin()` RLS policy; no admin account or UI is created in this phase. Storage reads are public; writes are restricted to admins.
- Migrations have not been applied remotely by this implementation. Apply them in order using the Supabase SQL Editor: open the project's SQL Editor, paste and run the complete contents of `0002_content.sql`, confirm it succeeds, then paste and run `0003_seed.sql`. Do not run `supabase db push` or `supabase db reset`. Verify the tables and placeholder rows in the Table Editor before switching the site to the database content.
- To regenerate the hand-written TypeScript schema after applying migrations and authenticating the Supabase CLI, run from the repository root in PowerShell:

  ```powershell
  npx supabase gen types typescript --project-id <project-ref> --schema public | Set-Content -Encoding utf8 src/lib/supabase/database.types.ts
  ```

### Reads, cache, and fallbacks

- `src/lib/content/index.ts` exports `getSiteSettings`, `getServices`, `getOffices`, `getStats`, `getPosts`, `getPostBySlug`, and `getAllPostSlugs`. These are server-only cached functions and use a cookie-less client with only the publishable key.
- Each reader uses `use cache`, `cacheLife("minutes")`, and a table tag (`site-settings`, `services`, `offices`, `stats`, or `posts`). Cache lifetime is one minute before revalidation and one hour before expiration. A future server-side admin action can revalidate the matching tag; no public invalidation endpoint is exposed.
- Zod validates Supabase responses. Failed requests and invalid responses are logged server-side and use the corresponding typed placeholder data. Empty successful content lists remain empty, except the static post-slug list uses its fallback when empty so static route generation always has a path.
- Article cover URLs are built by `src/lib/content/media.ts` from a `cover_path` and the Supabase project URL. `next.config.ts` permits only the project's derived `site-media` storage host and path.
- `npm run test:rls` uses the public URL and publishable key from the process environment. It checks public reads, unpublished-post visibility, denied writes, admin visibility, and storage uploads. It should be run only against the intended non-production/test project after both migrations and seeds are applied. A successful write probe is reported as a failure; any uniquely named probe created by a misconfigured policy must be removed manually.

### Adding a post with SQL

Until a CMS exists, insert posts in the Supabase SQL Editor. Keep article bodies as plain text and separate paragraphs with blank lines. Use an object path (or `null`) for `cover_path`.

```sql
insert into public.posts (
  slug, title, category, excerpt, body, cover_path, published_at, is_published
)
values (
  'example-travel-note',
  'Example travel note',
  'Travel notes',
  'A short summary for the news list and metadata.',
  E'First paragraph.\n\nSecond paragraph.',
  null,
  now(),
  false
);
```

Review the draft, then set `is_published = true` when approved. The public policy also hides posts whose `published_at` is in the future.

## Image optimization

- Keep source photographs in the Git-ignored `assets-original/` folder. `npm run optimize:images` creates same-basename WebP files in `public/images`, limits image width to 2400px, lowers quality as needed toward 400 KiB, and reports before/after sizes. It never removes originals.
- `npm run check:images` validates manifest image availability, prefers a matching WebP when present, and reports original-to-WebP sizes.
- The committed WebP files are already referenced by `src/lib/images.ts`; the original JPEGs remain unchanged in `public/images`. When adding a new image, use a matching base filename and update the central manifest.

## Design and token rules

- `src/app/globals.css` is the single source for the CSS custom properties and Tailwind theme mapping.
- Current placeholder colors: cream `#FCF8EE`, indigo `#241B5E`, decorative sky `#4FA3D1`, text-safe `--accent-text-cream` `#1F6688`, white, and muted divider line. The text-safe blue has 5.97:1 contrast on cream; the decorative sky has 2.64:1 and is not suitable for small cream-background text.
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

The homepage's Supabase readers use the publishable key only. When Supabase is unreachable or the content migrations are not yet applied, typed placeholders keep the site renderable.

## Assumptions

- “HorseBees” is the current project brand.
- Manrope is a placeholder geometric sans choice, pending brand review.
- Contact email, phone numbers, Instagram/LinkedIn destinations, and the seeded address are placeholders. Replace them before launch.
- The foundation migration seeds a reserved example phone number and `hello@example.com`; these are not client contact details.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is not present until the client supplies it, so the floating action remains hidden until configured.
- The project lives under OneDrive. File sync can contend with `node_modules`, build output, and Git; move the repository outside OneDrive if installs or builds become unreliable.
- Migrations are applied manually; implementation work does not change the remote database.
- Homepage copy and all three stat values remain illustrative placeholders pending approved brand language and verified business figures.
- The available `statsBg` photograph shows an airplane wing above sunset clouds rather than a blue-sky-only image; it is currently darkened for white-text contrast.
- No hero video asset is present, so the optional video slot is unused.
- The three About images remain in use at all viewport sizes: photo A is top-left, B is mid-right, and C is bottom-left on wide screens; compact layouts put A/B above the text and C below it, while mobile puts the text first, A/B in a staggered row, and C centered afterward.
- About enters its side-gutter layout at 1100px. Coarse-pointer devices and widths up to 1100px keep the slide/reveal but skip parallax; the media wrapper extends the image 10% above and below each aspect-ratio-sized frame so the configured maximum parallax cannot expose the frame background.
- Services, offices, globe destinations, news records, and footer contact details remain placeholder content until approved values replace the seeds and fallbacks.
- The globe uses the bundled 110m world-atlas topology for a lighter client payload. Singapore is shown and focusable with its data-driven point because that resolution omits its country geometry.
- At widths up to 900px the service panels use a stacked, lightweight reveal instead of a scroll pin; reduced-motion users always get static stacked panels. GSAP section animations do not initialize at widths up to 700px. This is the tested compact-screen fallback for smoother scrolling.
- The latest throttled Lighthouse runs measured mobile performance 68, accessibility 0.96, LCP 1.8s, TBT 3.16s, CLS 0; desktop performance 88, accessibility 0.96, LCP 1.1s, TBT 250ms, CLS 0. Lighthouse identified the mobile “Plan Your Trip” navbar label as its LCP candidate and the desktop hero wordmark as its candidate. Mobile TBT remains a pre-launch optimization item despite the smooth globe and stacked services in browser checks.
- WebP variants were generated from local copies of the current JPEGs; all source JPEGs are retained. New originals should be placed in `assets-original/` before running the optimizer.
- Next.js 16.5.3 with Cache Components does not support exporting `dynamicParams`; the news detail route therefore uses Next.js's default on-demand handling for ungenerated slugs and calls `notFound()` for missing or unpublished posts.
- The data fallback was exercised both against the pre-content schema and in a dev process using a throwaway unreachable Supabase URL and placeholder publishable key. Browser checks covered the new routes and the homepage at 375px, 768px, and 1440px with reduced motion on and off, plus five full-page scroll cycles and five About/home navigation cycles. No RLS probes were run because the migrations are unapplied.
- Lighthouse figures below are the Phase 4 homepage baseline, not a Phase 5 re-measurement. Run production browser checks and `npm run test:rls` after applying both migrations to the intended non-production project.

## Phases 0–9

| Phase | Scope                                                               | Status   |
| ----- | ------------------------------------------------------------------- | -------- |
| 0     | Scope and enquiry-first product rules                               | Done     |
| 1     | Next.js foundation, tooling, and versioned docs                     | Done     |
| 2     | Editorial shell, navigation, tokens, Supabase foundation            | **Done** |
| 3     | Hero, About, and Stats homepage narrative                            | **Done** |
| 4     | Homepage services, global presence, news, footer, and motion QA      | **Done** |
| 5     | Supabase-backed editorial content and inner pages                    | **Done** |
| 6     | Plan-your-trip enquiry flow and thank-you experience                 | **Done** |
| 6B    | Secure admin panel, lead management, and content editing             | **Done** |
| 7     | Staging verification, operational readiness, and deployment          | Planned  |
| 8     | Post-launch content and conversion improvements                      | Planned  |
| 9     | Ongoing accessibility, performance, and maintenance                   | Planned  |

### Exact next step: Phase 7

In a non-production Supabase project, apply any unapplied migrations in order: `0002_content.sql`, `0003_seed.sql`, `0004_leads.sql`, then `0005_admin.sql`. Create separate admin and non-admin test users, run `npm run test:rls` with the optional non-admin credentials configured, and complete the Phase 6B manual checklist below. Do not apply migrations or run write probes against production before those checks pass.

## Phase 6 lead flow

### Status

Phase 6 is implemented. The lead migration is a file for manual application and has not been pushed or applied remotely.

### Lead flow diagram

`/plan-your-trip` form -> browser field/pending state -> Server Action -> Zod validation -> honeypot/minimum-time/Turnstile checks -> HMAC IP hash and duplicate/rate queries -> admin Supabase insert -> redirect to `/thank-you?ref=<short id>` -> `after()` Resend owner notification and optional customer reply.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe Supabase publishable key. |
| `SUPABASE_SECRET_KEY` | Server-only key for lead inserts and rate checks. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile widget key. |
| `TURNSTILE_SECRET_KEY` | Server-only Turnstile verification key. |
| `LEAD_HASH_SALT` | Server-only HMAC salt used to hash client IP addresses. |
| `RESEND_API_KEY` | Server-only Resend API key. |
| `LEADS_NOTIFY_EMAIL` | Owner address for lead notifications. |
| `SEND_CUSTOMER_AUTOREPLY` | Set exactly to `true` to send the customer auto-reply. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International WhatsApp number. |
| `NEXT_PUBLIC_SITE_URL` | Canonical deployed site URL. |

### Apply migration 0004

1. Open the intended Supabase project SQL Editor.
2. Paste and run the complete contents of `supabase/migrations/0004_leads.sql`.
3. Confirm the `lead_status` enum and `leads` table exist and that `site_settings.brochure_url` exists.
4. Run `npm run test:rls` using only the publishable key environment variables.
5. Do not run `supabase db push`, `supabase db reset`, or remote database commands.

### Key rotation

- Rotate `SUPABASE_SECRET_KEY` in Supabase, then update local `.env.local` and Vercel server variables together.
- Rotate `TURNSTILE_SECRET_KEY` and the public Turnstile site key as a pair in Cloudflare and application environments.
- Rotate `RESEND_API_KEY` in Resend and update server environments.
- Generate a new random `LEAD_HASH_SALT`; after rotation, existing IP hashes no longer match and the salt can never be reconstructed.
- Never place server-only values in `NEXT_PUBLIC_*`, source, logs, screenshots, commits, or chat.

### Email testing

Set `RESEND_API_KEY`, `LEADS_NOTIFY_EMAIL`, and optionally `SEND_CUSTOMER_AUTOREPLY=true`. Submit a lead and verify the owner notification; with auto-reply enabled, verify the customer message in the Resend dashboard and customer inbox. Resend/provider failures must be visible only in server logs and must not prevent the saved lead or thank-you redirect.

### Manual lead tests

| Case | Expected result |
| --- | --- |
| Valid submission | Lead inserted once, owner email attempted, customer reply attempted only when enabled, redirect to thank-you. |
| Missing required fields | Server returns inline field errors; no insert or email. |
| Honeypot filled | Success-looking response; no insert or email. |
| Submitted under 3 seconds | Submission rejected with a friendly retry message; no insert. |
| Duplicate email within 10 minutes | Success-looking response with no new insert or email. |
| Duplicate phone within 10 minutes | Success-looking response with no new insert or email. |
| Six rapid submissions from one IP | Fifth onward succeeds visually only as success-looking but is not inserted or emailed. |
| Turnstile failure | Inline security error, widget reset, no insert. |
| Email provider failure | Lead remains inserted and thank-you redirect still succeeds; server logs the provider failure. |

### Privacy and CSP

The `/privacy` route is a clearly marked placeholder. The final legal text must be written or reviewed by the client or a lawyer before launch.

No strict CSP was added because it could break Cloudflare Turnstile or GSAP. The current security headers add `frame-ancestors 'none'` in CSP plus `X-Frame-Options: DENY`. If a strict CSP is introduced later, allow only approved origins, at minimum the Cloudflare Turnstile script/frame endpoints and any GSAP/font/media origins actually used. Do not weaken this silently.

### Assumptions

- The public lead form uses the existing placeholder contact details until they are replaced in Supabase or constants.
- The Resend sender is the provider sandbox sender until a verified production domain is configured.
- Duplicate and IP-rate responses intentionally do not disclose whether a lead was stored.
- Email delivery is best-effort through `after()` and is not durable or retried.
- The short thank-you reference is derived from the lead UUID; personal data is not rendered on the page.
- The site form is available to public users, but public database roles have no lead insert, select, update, or delete privileges.

### Test commands

- `npm run lint`
- `npm run typecheck`
- `npm run test:leads`
- `npm run test:rls`
- `npm run build`

## Phase 6B admin panel

### Architecture and security

- Admin routes live under `/admin`. `src/proxy.ts` refreshes Supabase sessions and redirects requests without an auth cookie as a convenience only.
- Every protected page, Server Action, and route handler independently calls `requireAdmin()`. That helper uses the cookie-backed `@supabase/ssr` client, `auth.getUser()`, and the `is_admin()` RPC; it never authorizes via `getSession()`.
- Admin reads and writes use the signed-in user's session and RLS. `SUPABASE_SECRET_KEY` remains confined to the enquiry submission code; admin code must not import or use it.
- `0005_admin.sql` adds admin-only lead DELETE and site-settings UPDATE policies, an append-only admin audit table, and an aggregate-only dashboard RPC. Audit summaries contain field names, not personal values.
- Admin routes are noindex/nofollow, no-store, and receive no-referrer and frame-ancestor protections. Public navigation, footer, motion transitions, Lenis, and floating WhatsApp chrome are omitted under `/admin`.
- There is no public sign-up. A non-admin who signs in sees the no-access page and can sign out.

### Apply migrations and create the first admin

1. In the Supabase Dashboard, open **SQL Editor** for the intended project. Ensure the prerequisites `0002_content.sql`, `0003_seed.sql`, and `0004_leads.sql` are applied in order, then apply `supabase/migrations/0005_admin.sql`. Skip migrations already applied. Do not run `supabase db push` for this manual workflow.
2. In **Authentication → Users**, choose **Add user**, enter the owner's email and a strong password, and create the account. Open the new user and copy its UUID.
3. In **SQL Editor**, add that exact UUID to the allowlist:

   ```sql
   insert into public.admins (user_id)
   values ('PASTE-COPIED-AUTH-USER-UUID-HERE')
   on conflict (user_id) do nothing;
   ```

   Verify the returned row has the intended `user_id`. Do not add an account to `public.admins` until its owner is verified.

### Admin account security and recovery

- In the Supabase Dashboard, open **Authentication → Settings → Multi-Factor Authentication** and enable TOTP (authenticator-app) factors. Admins must enroll a factor using an MFA-capable client. This admin panel does not yet provide factor enrollment/challenge screens or enforce the `aal2` assurance claim; enabling TOTP in Supabase alone does not mean MFA is enforced for `/admin`. Do not claim MFA protection until an MFA challenge and server/RLS assurance checks are implemented and verified.
- To reset an admin password, open **Authentication → Users**, select the user, and use the dashboard's password reset/recovery action. Complete the recovery through the email link; do not share a password in chat or source control.

### Manual verification checklist

- [ ] While logged out, visit `/admin` and every `/admin` section, detail, and export URL; each protected request must require login.
- [ ] Sign in as a non-admin; confirm the no-access page appears and Sign out works.
- [ ] Sign in as the admin; verify dashboard aggregates, lead search/filters/pagination, lead detail, status and notes updates, confirmed deletion, and CSV export.
- [ ] Tamper with submitted section, record IDs, lead IDs, or action fields; verify invalid/unowned IDs cannot mutate records and the action reports an error.
- [ ] Export a test value beginning with `=`, `+`, `-`, or `@`; verify CSV output prefixes it with a single quote and correctly escapes quotes/newlines.
- [ ] Create/edit/publish/unpublish/delete a post, service, office, and stat; edit site settings and verify public content updates after each save.
- [ ] Upload a valid image, replace it, and confirm the prior file is removed. Verify a wrong MIME type and a file larger than 5 MB are rejected.
- [ ] Use keyboard-only navigation at 375px, 768px, and 1440px; verify visible focus, responsive navigation/forms, table semantics, and sign-out.

The optional non-admin portion of `npm run test:rls` runs only when both `TEST_NONADMIN_EMAIL` and `TEST_NONADMIN_PASSWORD` are present in the process environment. It never prints credential values. Run it only against a non-production project; any unexpected successful write/upload is reported as a failure and may require removing its uniquely named probe.

### Assumptions

- The owner supplies the admin email, password, and MFA device out-of-band.
- `0004_leads.sql` and `0005_admin.sql` are applied manually and in order; migrations are not run by this application.
- The admin dashboard is aggregate-only for lead metrics; detailed personal data is available only in the paginated lead management views.
- Content editing uses plain textareas; rich-text editing, bulk operations, and multi-user roles are out of scope.
- Image replacement removes the previous storage object after the database save; storage cleanup failures are surfaced for manual follow-up.
- Phase 7 begins with non-production migration and workflow verification before production deployment.
