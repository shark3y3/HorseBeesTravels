# Lighthouse Performance Baseline

Measured: 2026-12-22

Environment:
- Next.js 16.5.3 production build via `npm run build` and `npm run start`
- Chrome 144, Lighthouse 13.9.1
- Mobile: mobile emulation
- Desktop: Lighthouse desktop preset
- Supabase public URL/key values were placeholders only; no database or `.env.local` data was read or changed

Scores use `Performance / Accessibility / Best Practices / SEO`. Transfer size and request count include the browser's observed production resources.

## Mobile

| Route | Scores | LCP | CLS | TBT | Transfer | Requests | LCP element | Largest JS chunks |
|---|---:|---:|---:|---:|---:|---:|---|---|
| `/` | 85 / 96 / 100 / 90 | 0.90 s | 0 | 610 ms | 0.40 MiB | 24 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/about` | 90 / 96 / 100 / 100 | 0.98 s | 0 | 429 ms | 0.36 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/services` | 80 / 100 / 100 / 100 | 2.66 s | 0 | 660 ms | 0.45 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/news` | 65 / 100 / 100 / 90 | 3.63 s | 0 | 612 ms | 0.33 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/news/making-room-for-slow-travel` | 84 / 100 / 100 / 100 | 0.92 s | 0 | 666 ms | 0.32 MiB | 23 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/plan-your-trip` | 76 / 92 / 100 / 100 | 2.53 s | 0 | 919 ms | 0.39 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |

## Desktop

| Route | Scores | LCP | CLS | TBT | Transfer | Requests | LCP element | Largest JS chunks |
|---|---:|---:|---:|---:|---:|---:|---|---|
| `/` | 98 / 96 / 100 / 90 | 0.91 s | 0 | 90 ms | 0.52 MiB | 24 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/about` | 100 / 96 / 100 / 100 | 0.27 s | 0 | 38 ms | 0.39 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/services` | 100 / 100 / 100 / 100 | 0.29 s | 0 | 21 ms | 0.44 MiB | 24 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/news` | 100 / 100 / 100 / 90 | 0.27 s | 0 | 18 ms | 0.38 MiB | 26 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/news/making-room-for-slow-travel` | 100 / 100 / 100 / 100 | 0.24 s | 0 | 42 ms | 0.35 MiB | 23 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |
| `/plan-your-trip` | 93 / 92 / 100 / 100 | 0.56 s | 0.135 | 129 ms | 0.42 MiB | 25 | Lighthouse did not expose a node label | `1oa2-j3vgo2bm.js` 70.9 KiB; `1jkg3stjw1xmr.js` 54.1 KiB; `2bpnyculukxpq.js` 36.8 KiB |

## Baseline observations

- Mobile `/news` is the poorest performance result at 65, with LCP 3.63 s and 612 ms TBT.
- `/plan-your-trip` is 76 mobile and 93 desktop. Desktop CLS is 0.135, above the 0.1 target.
- Mobile `/services` meets no reported performance target below 85, with LCP 2.66 s.
- `/` is 85 mobile and 98 desktop.
- All mobile and desktop routes reported CLS 0 except desktop `/plan-your-trip`.
- Lighthouse 13.9.1 did not expose LCP element nodes in the all-category reports. A separate performance-only run confirmed `/services` on mobile had the holidays service image as an LCP candidate.

## Largest chunks

The three most consistently largest JavaScript resources observed were:

1. `1oa2-j3vgo2bm.js` — 70.9 KiB
2. `1jkg3stjw1xmr.js` — 54.1 KiB
3. `2bpnyculukxpq.js` — 36.8 KiB

These are resource names in the placeholder production build. Exact chunk identity and content will be confirmed during bundle analysis.
