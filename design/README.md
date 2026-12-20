# HorseBees — design presentation

Open `index.html` in a browser. There is no build step. The pages are static HTML, CSS, and a little JavaScript. This folder is the design, not the website.

## Assumptions

The brief left business, audience, mood, and contact in brackets. These are the decisions this design is built on. Change any of them and the copy, prices, and form fields should be revisited.

1. HorseBees is a small Delhi studio that plans private journeys. It sells land arrangements: houses, cars, guides, boats. It does not sell flights in a cart, and it does not take payment on the site.
2. The audience is couples and families in India, about 25 to 45, mostly on a phone. They plan 4 to 14 nights, in English, at a mid-to-high budget. Illustrative land rates in this design run about ₹64,000 to ₹2,48,000 for two people.
3. The mood is cinematic, premium, and adventurous. Adventurous here means a quiet road and an early start, not a logo made of a compass.
4. Contact, both fictional: WhatsApp +91 98100 26400, email hello@horsebees.com. Replies are written by a person between 9:00 and 19:00 IST, seven days. Sunday notes are shorter.
5. There is no public shop. Guests do not drop in. A meeting is by appointment.
6. The name is a private joke between two founders: one used to lead horse trails out of Jaisalmer, the other kept bees in a Kumaon orchard. The homepage does not explain this. About can.
7. Prices are design examples for 2026, land only, for two sharing. They are not a live tariff. A single traveller is not half price, because the car is the same. The quote letter says so.
8. A quote becomes a booking only when both sides confirm it in writing, usually by email, and any money moves by bank transfer off the site. The interface never asks for a card.
9. The India / International control is not a second website. On the flight it scrolls to that leg. On the plain list it filters. Clicking the active side again restores the full journey. Arrival, takeoff, and landing stay available in every filter because every trip still begins and ends.
10. "Plan my trip" opens the long planner. "Enquire" on a journey opens the short form, pre-filled with that journey. On a package page the short form is the sticky panel. From a list it is the side panel (a bottom sheet on a phone).
11. Only one package detail is drawn in this pass: Spiti in Late Light. Other journeys enquire directly. Their detail pages will use the same layout.
12. The progress rail, the skip link, and the leg toggle belong to the homepage flight. Every page keeps "Plan my trip" in the header and the WhatsApp button, so the enquiry is in the first screen.
13. WhatsApp opens the real WhatsApp app with a human sentence (page + journey). The form's hidden source key is for the studio, not for the chat.
14. The site is English only in this pass. Guest names in the sample states (Meera Iyer, Neha and Kabir) are fictional.
15. Photography is not chosen yet. Every picture in the prototype is a gradient or an inline drawing. Production will use the studio's own photographs, never stock suitcases.
16. On a phone, the flight should be drawn in 2D (layered stills), not video. Most guests are on mobile data. The storyboard says when a loop is optional.
17. Privacy, for the future page: the form stores name, phone, email, and trip notes in order to reply; notes are kept 24 months and then deleted; the list is not sold; WhatsApp is a separate company once the guest leaves the site.
18. The prototype forms do not send anywhere. Submit stores the answers in the browser for the thank-you screen, then forgets them when the tab closes.

19. Primary button hover warms from `#E25B3C` (4.81:1 with navy) to `#FF6B4A` (6.18:1 with navy), with `#EE5E3E` (5.23:1) when pressed — replacing the earlier `#C2412A` hover state (3.39:1), which failed WCAG AA with navy text.

## What is in this folder

| File | What it is |
| --- | --- |
| `index.html` | One-click presentation page for the owner |
| `01-sitemap-and-flows.md` | Full sitemap (incl. Blog phase-2), three flows, every enquiry door & pre-fill |
| `02-design-system.md` | Refined color system (WCAG AA checked), typography, motion & component specs |
| `tokens.css` | All design tokens as CSS custom properties |
| `tokens.json` | All design tokens as structured JSON (with contrast audit) |
| `03-wireframes/` | Low-fidelity greyscale HTML wireframes (375px & 1440px) with annotated CTAs |
| `04-homepage-storyboard.md` | All 8 flight scenes, scroll % table, mobile 2D fallback & reduced-motion plan |
| `05-hifi/home.html` | Arrival & Himalayas full-screen stills, flight shot list, Landing & All Journeys |
| `05-hifi/packages.html` | Responsive package card grid (all 14 journeys) with filters & quick enquiry |
| `05-hifi/package.html` | Spiti in Late Light — full package detail mockup with sticky enquiry |
| `05-hifi/enquire.html` | Quick-enquiry modal, 4-step trip planner, thank-you state & field states |
