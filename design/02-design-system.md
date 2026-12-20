# Design system

The site should feel like a printed journey letter that happens to move. Wide margins, a serif for the voice, a sans for the facts, and color used the way a sky uses color.

Tokens live in `tokens.css` and are mirrored as structured data in `tokens.json` (ready for Tailwind, CSS-in-JS, or Figma Variables later). Component CSS should consume those variables and not invent new hex values.

## Why the palette moved

The four brief colors stay. Two of them cannot carry interface text, so the system splits atmosphere from ink.

| Pair | Ratio | Verdict |
| --- | --- | --- |
| `#0B1B2B` navy on `#F4EBDD` sand | 14.74:1 | Body text. Unchanged. |
| `#0B1B2B` on `#FBF7F2` paper | 16.33:1 | Body text. |
| `#F4EBDD` on `#16324A` dawn sky | 11.18:1 | Header at rest on the arrival scene. |
| `#F4EBDD` on `#2A120C` landing night | 14.93:1 | Landing type. |
| `#FFFFFF` on `#FF6B4A` coral | 2.82:1 | Fails. Coral is a sky color. It is never a button with white type. |
| `#0B1B2B` on `#FF6B4A` coral | 6.18:1 | Passes AA. Hover fill for primary button, and sky glow. |
| `#0B1B2B` on `#EE5E3E` active coral | 5.23:1 | Passes AA. Pressed fill for primary button so navy label stays readable. |
| `#0B1B2B` on `#E25B3C` deepened coral | 4.81:1 | Passes AA. Primary button fill at rest. Navy label on living coral. |
| `#0B1B2B` on `#C2412A` deep rust | 3.39:1 | Fails AA for small text. Never pair with navy text — use `#FFFFFF` (5.14:1) if ever needed as a deep warning/editorial fill. |
| `#E9B872` gold on `#F4EBDD` | 1.54:1 | Fails. Gold is never small text on paper. |
| `#0B1B2B` on `#E9B872` | 9.59:1 | Gold rules and large marks on navy, or navy type on a gold field. |
| `#6B4A2E` bronze on `#FBF7F2` | 7.45:1 | Eyebrows, day numbers, warm meta. |
| `#3E5163` muted on `#F4EBDD` | 6.94:1 | Secondary sentences. |
| `#5C6B7A` on `#FBF7F2` | 5.13:1 | Placeholders only. |
| `#9E2B2B` danger on `#FBF7F2` | 6.95:1 | Error text. |
| `#1F4D3A` on `#FBF7F2` | 9.03:1 | Success text. |
| `#FFFFFF` on `#0E6B4F` | 6.49:1 | WhatsApp button. The usual `#25D366` fails with white, so the green is deeper. The icon still reads as WhatsApp. |
| `#E25B3C` on `#FBF7F2` | 3.40:1 | Large type and the active progress dot only. Not links, not labels. |

Navy type on coral, rather than white type on a darker red: a dark red button looks like a sale. Navy on coral looks printed, like a travel poster, and the original coral is still free to burn in the sky.

Gold is light. Bronze does the warm work in paragraphs.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--navy`, `--ink` | `#0B1B2B` | Text, primary night, filled controls |
| `--sand` | `#F4EBDD` | Warm bands, the solid header, destination fields |
| `--paper` | `#FBF7F2` | Page ground |
| `--paper-raised` | `#FFFFFF` | Inputs |
| `--sand-deep` | `#E7D9C4` | Pressed sand, quiet bands |
| `--coral` | `#FF6B4A` | Sky, glow, and primary button hover (6.18:1 with navy) |
| `--coral-ink` | `#E25B3C` | Primary button fill at rest (4.81:1 with navy) |
| `--coral-active` | `#EE5E3E` | Primary button pressed fill (5.23:1 with navy) |
| `--coral-press` | `#C2412A` | Decorative deep rust only (never with navy text; 3.39:1) |
| `--gold` | `#E9B872` | Rules, stars of light, large marks on navy |
| `--bronze` | `#6B4A2E` | Kickers and numerals |
| `--ink-muted` | `#3E5163` | Supporting copy |
| `--danger` | `#9E2B2B` | Errors |
| `--ok` | `#1F4D3A` | Valid fields |
| `--whatsapp` | `#0E6B4F` | The floating button |
| `--line` | ink at 16% | Hairlines |

Scene skies (`--sky-dawn-top`, `--sky-hima`, `--sky-night`, and the gradients in the storyboard) are not text colors.

## Type

Display is Cormorant Garamond, 500, with italics for the one word that should feel spoken. Body and interface are Inter. Both come from Google Fonts. If they do not load: Palatino, then Georgia; Segoe UI, then Helvetica.

| Token | Size | Line height | Use |
| --- | --- | --- | --- |
| `--text-xs` | 12px | 1.4 | Legal, captions. Nothing smaller. |
| `--text-sm` | 14px | 1.45 | Meta, prices' footnotes |
| `--text-md` | 17px | 1.6 | Body. 17px because most guests are on a phone. |
| `--text-lg` | 20px | 1.5 | Ledes |
| `--display-sm` | 28–36px | 1.15 | Section titles, card titles in the serif |
| `--display-md` | 38–58px | 1.05 | Scene titles inside the shot list, package title on a phone |
| `--display-lg` | fluid, up to 122px | 0.92 | Arrival headline only |

Uppercase kickers: Inter 12px, weight 600, tracking `0.16em`, bronze on paper, sand on night. Headlines track `-0.03em`. Prose max width `62ch`. Poster ledes max about `34ch`.

Split headlines: each line is its own element. In the live site a mask reveals the line. In these stills the line rises and fades over 900ms so the serif's descenders are not cut off. Reduced motion shows the lines settled.

## Space, radius, shadow, motion

Space steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Page margin is 20px on a phone and 40px from 900px up. The homepage also clears a 56px rail on the left.

Radius: 12px fields, 20px cards and pictures, 28px the enquiry panel and the phone sheet, pill for toggles and the rail.

Shadows are soft and low, ink at 10 to 16 percent. They lift a card off a ridge. They do not decorate type.

| Token | Value | Use |
| --- | --- | --- |
| `--dur-fast` | 160ms | Hover, magnetic settle, focus |
| `--dur-base` | 280ms | Cards, panels |
| `--dur-slow` | 520ms | Scene cross-fades in the future build |
| `--dur-cine` | 900ms | Headline lines |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances |
| `--ease-soft` | `cubic-bezier(0.4, 0, 0.2, 1)` | State changes |
| `--ease-magnetic` | `cubic-bezier(0.16, 1, 0.3, 1)` | The label inside a button |

Reduced motion removes the rise, the magnetic shift, the custom cursor, and smooth scrolling. Nothing that conveys meaning depends on motion.

## Buttons

All text buttons are at least 44px tall, 16px horizontal padding, Inter 15px weight 600, radius pill. The label sits in an inner span so the magnetic shift does not move the hit area.

| Kind | Class | Look | Where |
| --- | --- | --- | --- |
| Primary | `.btn--primary` | Fill `--coral-ink`, label `--ink` | The one action: Plan my trip, Enquire, Send |
| Primary on night | header at rest, landing | Fill `--sand`, label `--ink` | When the bar behind the button is dark |
| Secondary | `.btn--secondary` | Transparent, 1.5px ink border, ink label | The second action: Skip, Back, Read the journey |
| Ghost | `.btn--ghost` | No border. Underline on hover. Still 44px tall. | Quiet companions: "Plan it in more detail" |
| Magnetic | `.btn--magnetic` | Primary or secondary, plus the label shift | Header and poster CTAs on a fine pointer |

States, all kinds:

- Hover: primary warms to `--coral` (`#FF6B4A`, 6.18:1 with navy label — brightening on hover keeps WCAG AA intact without a harsh text-color flip). Secondary fills `--sand-deep`.
- Focus-visible: 2px solid ink outline, 3px offset. On the dark header, the outline is sand.
- Pressed: `--coral-active` (`#EE5E3E`, 5.23:1 with navy) + `translateY(1px)`.
- Disabled: 45% opacity, no pointer. Disabled contrast is allowed to drop.
- Magnetic: the inner label moves at most 8px toward the pointer. The button box stays. Off for coarse pointers and reduced motion.

One primary button per band. The header's Plan my trip is allowed to repeat because it is persistent, not a second idea.

## Package card

Used on scenes, over a picture of a place.

- Width: about 78% of the screen in a horizontal snap row on a phone; a third of the row on a desktop, staggered with margin, not a transform, so hover still lifts.
- Radius 20px. Ground `--paper`. Shadow `--shadow-card`.
- Media 160px tall (200px from 1100px), gradient or drawing, no text on it.
- Body padding 16px. Eyebrow 12px bronze. Title serif 28px. One sentence, muted, two lines at most. Meta 14px. Price ink, with "for two, land only" in muted 14px.
- Enquire is a primary button, full width on the phone card, auto width from 700px.
- Hover (fine pointer): translateY(-8px), shadow `--shadow-lift`, 280ms.
- The title of a journey that has a detail page is a link. Enquire is a separate control. They are never nested.

## Destination card

Used when a place, not a package, is the choice. Two unequal cards: India wider than International on a desktop.

- Min height 220px on a phone, 320px from 900px. Radius 28px. Padding 24px. Content aligned to the bottom.
- Light version: sand-to-peach gradient, ink type. Dark version: navy, sand type.
- Kicker, then a serif promise at `--display-sm`, then the place names in 14px.
- The whole card is one link. Hover lifts 8px. Focus-visible outline as above.
- No icon row, no "explore" arrow made of a chevron font.

## Testimonial card

No stars and no avatar. A quote in Cormorant italic at 28px or larger, max 28ch, then an em dash, the names, the city, and the journey in Inter 14px muted.

On paper the card has no box, only a bronze rule 32px wide above it. On the landing night the quote is sand and the rule is gold, and there is still no box.

## Fields

Label above the control, Inter 14px weight 600. The control is white, 52px tall, radius 12px, 1px `--line-strong`, padding 12px 14px. Textarea min height 120px. Full width of the column.

| State | Treatment |
| --- | --- |
| Default | White field, ink type, label ink |
| Focus | Border becomes ink. Outline 2px ink, offset 2px. |
| Error | Border and message `--danger`. Message under the field, 14px. Example: "Add a name so we know who to answer." Also listed in an alert at the top of the step, with a link to the field. |
| Success | Border and message `--ok`, 14px. Example: "We can reply to this." Applied after the guest leaves a valid field. Not applied to empty optional fields. |

The error alert is a 3px danger rule on the left, not a filled red box. Placeholder text is rare. The textarea may hold a prompt. Selects use a native control with a drawn chevron so the browser's menu still works.

Choice cards (who is travelling, pace, stay) are radios with a 44px minimum, radius 16px, a title and a one-line note. Selected: navy fill, sand type. Chips (places) are pills, same selected treatment.

## Header

Height about 112px on a phone (two rows) and 80px from 900px. The first row is the wordmark and Plan my trip. The second row, on the homepage, is India / International and Skip journey. Inner pages replace that row with a single text link, All journeys.

| State | When | Look |
| --- | --- | --- |
| Transparent | Homepage, at rest, over the dawn | No fill. Wordmark, skip, and toggle in sand. Plan my trip is a sand pill with navy type, because the top of the sky is `#16324A`. |
| Solid | After 8px of scroll, and on every inner page | `--paper` at 92% with a 16px blur, a hairline under it, ink type. Plan my trip returns to coral with a navy label. |

The wordmark is Cormorant 28px. It goes to the top of the flight, or to the homepage from an inner page.

The leg toggle is a pill. Neither side is filled on the full journey. The active side is navy with sand type. A live line tells the screen reader, and the eye, which map is showing. Clicking the active side restores the full journey.

Focus states as specified. Every control in the bar is at least 44px.

## Footer

Paper ground, a top hairline, 48px padding. Four facts: the one-line promise, Plan (two links), Contact (WhatsApp, email, the hours), and a legal line. The wordmark repeats in the serif. No newsletter field. No social row until the studio actually has those accounts.

"No bookings are taken on this website" is always visible. It is a trust line, not a disclaimer in 10px grey.

## Journey progress

Fixed to the left, under the header, vertically centered. A sand pill holds one control per scene so the dot never sits on an unknown photograph.

- Hit target 44 by 44. The visible mark is 7px.
- Current scene: 9px coral mark with a 4px coral halo at 25% opacity. The name is set in Inter 13px inside the pill, to the right of the mark, from 900px up. On a phone the name is only in the accessible label.
- Other scenes in the current filter: 7px ink mark.
- Scenes outside the filter: a hollow ink ring, still clickable.
- Arrival, takeoff, and landing are never hollow. They belong to both legs.
- Focus-visible outline on the 44px target.

The rail is homepage only.

## Floating WhatsApp

56px circle, `--whatsapp` fill, white icon, 4px paper ring so it survives busy photographs. Position: 16px from the right and the bottom. On the package page on a phone it sits in the right-hand gap of the enquiry dock, not on top of it.

Accessible name: "WhatsApp HorseBees about this page." Hover lifts 4px. Focus-visible outline sand, offset 3px, because the button is dark.

It is hidden while the short-form panel is open, so the close control is not covered.

## Short-form panel (modal)

Not a card in the middle of the screen.

- Desktop: a panel fixed to the right edge, 440px wide, full height, paper, radius 0, shadow `--shadow-modal`. The rest of the page is a navy scrim at 46%. Clicking the scrim closes it.
- Phone: a sheet from the bottom, radius 28px on the top corners, max height 92svh, the page dimmed behind it.
- Close is a 44px control at the top, label "Close". Escape closes. Focus moves to the heading when it opens, not to the first field, so a phone does not open the keyboard over the form.
- Title serif: "Tell us the trip." If a journey was filled in, its name is the first line under the title, and the guest can change the place.
- Primary: Send the enquiry. Ghost: Plan it in more detail.

## Long planner

A letter, not a dashboard. One question at a time, left aligned, column about 680px, starting near the left margin on a large screen.

Steps: 1 Who, 2 Where, 3 Pace, 4 Reply. The guest may return freely. They may not skip ahead until the current step is valid. The prototype's review links can jump, and they are labeled as review links so they are not mistaken for the product.

The thank-you is the same column. Serif: "It is with us." Then a definition list of what was understood. Then WhatsApp, and a way back to the journeys. No confetti.

## Motion and the cursor

On a fine pointer, with motion allowed, the cursor is a 6px dot and a 32px ring, both in difference blend so they show on sand and on navy. Over a link or button the ring grows to 56px. Over a field the custom cursor hides and the native text cursor returns. The cursor is painted only after JavaScript runs. If the script fails, the browser cursor remains.

Grain, from a tiny inline noise tile, sits on pictures and skies at low opacity. It never sits on a form.

## Accessibility floor

- Contrast as in the table, AA for text and for the controls.
- Tap targets 44px.
- Focus visible on every control, including the rail and the chips.
- The header CTA is in the first screen on every page. The package page also puts Enquire in the mast, and keeps a dock on the phone.
- Form errors are text, tied to the field with `aria-describedby` / `aria-invalid`, validated after blur (never on every keystroke), cleared on input, and summarized in a live alert.
- Modals use the native `<dialog>` element (`showModal()`, `closedby="any"` where supported, `overscroll-behavior: contain` on dialog and backdrop) rather than manual focus traps or locking root overflow.
- `prefers-reduced-motion` is respected.
- The flight is not the only way to the journeys. Skip is in the header.
