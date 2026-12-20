# Sitemap and flows

HorseBees is an enquiry studio. Every page ends in a note to a person, or a WhatsApp chat. Nothing is booked on the site.

The India / International control and the progress rail live on the homepage. "Plan my trip" and WhatsApp live on every page.

## Sitemap

| Page | Future URL | Job | Visual weight |
| --- | --- | --- | --- |
| Home | `/` | The flight. Eight scenes, dawn to dusk. Skip jumps to the plain list. | 3D on desktop. 2D parallax on phones. |
| Destinations | `/destinations` | Five places, as a contents page, not a tile grid. | Editorial. No 3D. |
| Destination detail | `/destinations/himalayas` (also `rajasthan`, `kerala-and-goa`, `bali-and-maldives`, `dubai-and-europe`) | Why this place, when to go, 3 to 6 journeys, one enquiry. | Light 3D or a single still from the flight. The rest is type. |
| Packages | `/packages` | The whole map as a list. This is where "Skip journey" lands. Filter: India / International. | Editorial list. No 3D. |
| Package detail | `/packages/spiti-in-late-light` | Enough to trust the week: pictures, days, what is included, a sticky enquiry. | No 3D. Large stills. |
| About | `/about` | Who answers the form. The horse-and-bees story can live here, short. | Editorial. |
| Blog (later) | `/journal` | Phase-2 field notes, seasonal guides, and quiet dispatches (e.g. "Spiti in September vs June"). Ends with one contextual enquiry CTA, never pop-ups or newsletter traps. | Editorial. No 3D. |
| Contact | `/contact` | The long planner, plus WhatsApp, email, and the hours. | Editorial. Same form as "Plan my trip". |
| Thank-you | `/thank-you` | Confirms the note, repeats what was understood, offers WhatsApp if the date is soon. | Editorial. No offers, no related trips. |
| 404 | `/404` | "This page has moved. The journey has not." One line, then Plan my trip and All journeys. | Editorial. |
| Privacy | `/privacy` | What the form stores, why, how long (24 months), and that WhatsApp is outside the site. | Plain type. |
| Terms | `/terms` | A quote is not a booking until both sides confirm it in writing. Prices on the site are from-rates, land only. HorseBees does not sell the flight. | Plain type. |

### Destinations

| Place | Region | When the copy says to go | Example journeys |
| --- | --- | --- | --- |
| Himalayas | India | Late May to early October. September is the bias. | Spiti in Late Light; A house above Manali; Sikkim before the rain |
| Rajasthan | India | October to March. Avoid late May. | A week of forts, slowly; Jaisalmer by horse at dusk |
| Kerala and Goa | India | Kerala October to March, and the monsoon on purpose. Goa November to March. | Backwaters, no rush; Monsoon in Wayanad; A Goa house |
| Bali and the Maldives | International | Maldives December to April for calm water. Bali is kinder in the dry months, May to September. | Ubud, five slow mornings; A reef house; Bali with a child in tow |
| Dubai and Europe | International | Dubai November to March. Lisbon spring or September. Dolomites January to March for snow, June for walking. | Dubai, then quiet; Lisbon and the Alentejo; A winter week in the Dolomites |

### Package list (the plain catalog)

Land only, for two, illustrative 2026 rates. Detail page in this design pass: Spiti only.

| Journey | Place | Days | From | Slug |
| --- | --- | --- | --- | --- |
| Spiti in Late Light | Himalayas | 8 | ₹1,48,000 | `spiti-in-late-light` |
| A house above Manali | Himalayas | 6 | ₹96,000 | `a-house-above-manali` |
| Sikkim before the rain | Himalayas | 9 | ₹1,72,000 | `sikkim-before-the-rain` |
| A week of forts, slowly | Rajasthan | 7 | ₹1,26,000 | `a-week-of-forts-slowly` |
| Jaisalmer by horse at dusk | Rajasthan | 5 | ₹1,18,000 | `jaisalmer-by-horse-at-dusk` |
| Backwaters, no rush | Kerala and Goa | 6 | ₹1,05,000 | `backwaters-no-rush` |
| Monsoon in Wayanad | Kerala and Goa | 5 | ₹78,000 | `monsoon-in-wayanad` |
| A Goa house | Kerala and Goa | 4 | ₹64,000 | `a-goa-house` |
| Ubud, five slow mornings | Bali and the Maldives | 6 | ₹1,58,000 | `ubud-five-slow-mornings` |
| A reef house | Bali and the Maldives | 5 | ₹2,40,000 | `a-reef-house` |
| Bali with a child in tow | Bali and the Maldives | 7 | ₹1,82,000 | `bali-with-a-child` |
| Dubai, then quiet | Dubai and Europe | 5 | ₹1,36,000 | `dubai-then-quiet` |
| Lisbon and the Alentejo | Dubai and Europe | 8 | ₹2,15,000 | `lisbon-and-the-alentejo` |
| A winter week in the Dolomites | Dubai and Europe | 7 | ₹2,48,000 | `a-winter-week-in-the-dolomites` |

## Flow A — Home, then a journey, then a note

1. The guest arrives in the dawn scene. "Plan my trip" is already in the header. They can write now, or scroll.
2. They scroll into the Himalayas. The sky has cooled. Three journeys sit on the ridge.
3. They choose Spiti in Late Light. The title opens the journey page. "Enquire" opens the short form with the name already filled.
4. On the journey page the price, the length, and an Enquire button are in the first screen. The longer form stays beside the days on a large screen, and a bar holds Enquire on a phone.
5. They send the note. The thank-you repeats the journey name and the month. If they are travelling inside three weeks, the page asks them to send the same note on WhatsApp, starting with the word SOON.

They never make an account, and they never see a payment field.

## Flow B — Skip the flight

1. From any scene, "Skip journey" jumps to the plain list. The flight is gone. The list is a contents page: name, place, days, from-price, Enquire.
2. India / International filters that list. Clicking the active side again shows the whole map.
3. Enquire opens the short form. The journey name, the place, and the source `home-list` are already filled.
4. "Plan it in more detail" switches to the long planner without clearing the journey name.
5. Send, then the same thank-you as Flow A.

## Flow C — WhatsApp from anywhere

1. The green button is fixed on every page, including the thank-you and the 404.
2. It opens WhatsApp with a sentence, not a blank chat. On a journey page the sentence names the journey. On the flight it names the scene.
3. The conversation continues in WhatsApp. The site does not pretend to track it. If they come back, the form is still there.
4. The studio treats a WhatsApp thread and a form note as the same kind of lead. The person who replies is the same.

## Enquiry doors

Hidden fields on every form: `package`, `destination`, `source`. If a value is unknown it is sent empty, not guessed. The guest can still see, and edit, the journey name when one was filled in.

| Door | Where it sits | Opens | Package | Destination | Source |
| --- | --- | --- | --- | --- | --- |
| Plan my trip | Header, every page | Long planner | Empty, unless they were already on a journey page | Empty, or that journey's place | `nav` plus the page name, e.g. `nav-home`, `nav-package-spiti` |
| Plan my trip | Arrival scene, under the headline | Long planner | Empty | Empty | `home-arrival` |
| Plan the mountain weeks | Himalayas scene | Long planner | Empty | Himalayas | `home-himalayas` |
| Enquire on a scene card | Scenes 1, 2, 3, 5, 6 | Short form | That journey | That place | `home-himalayas`, `home-rajasthan`, `home-kerala`, `home-islands`, `home-cities` |
| Plan a trip that leaves India | Takeoff scene | Long planner | Empty | Empty | `home-takeoff` |
| Plan my trip | Landing scene | Long planner | Empty | Empty | `home-landing` |
| Enquire on a list row | Plain packages list | Short form | That journey | That place | `home-list` |
| Read the journey, then sticky Enquire | Package page, first screen and sticky panel | Short form on the page | Spiti in Late Light | Himalayas | `package-spiti` |
| Phone dock Enquire | Package page, phones only | Scrolls to the same short form | Spiti in Late Light | Himalayas | `package-spiti` |
| Plan it in more detail | Inside the short form | Long planner, same pre-fill | Kept | Kept | Previous source, kept |
| Write by email | Footer | Email draft | In the body if known | In the body if known | `footer` plus page |
| WhatsApp button | Fixed, every page | WhatsApp, human sentence | Named in the sentence if known | Named if known | Not a form field. The sentence names the page. |
| Ask about this day | Under each day on the package page | Short form | Spiti in Late Light, plus "Day N" in the note | Himalayas | `package-spiti-day` |
| Footer Plan my trip | Footer | Long planner | Empty | Empty | `footer` |
| Thank-you WhatsApp | Thank-you page | WhatsApp, sentence starts with the journey name | Kept in the sentence | Kept | The guest is told to start with SOON if the date is inside three weeks |
| 404 Plan my trip | 404 page | Long planner | Empty | Empty | `404` |
| Contact page | `/contact` | Long planner | Empty | Empty | `contact` |
| Journal article end CTA (later) | `/journal/{slug}` | Short form or long planner | Empty, or featured journey | Article region | `journal-{slug}` |

The short form asks for five things: name, WhatsApp number, place (filled when we know it), month, and one line about how the trip should feel. The long planner asks who is coming, where and when, the pace and the budget, then how to reply.

A person replies within one working day. The thank-you says that in one sentence. It does not promise a minute.
