-- PLACEHOLDER CONTENT: replace these values after production copy and business details are approved.

insert into public.services (
  id,
  slug,
  title,
  summary,
  description,
  image_key,
  sort_order,
  is_published
)
values
  (
    '10000000-0000-4000-8000-000000000001',
    'holidays',
    'Holidays',
    'Thoughtful itineraries, shaped around you.',
    'Thoughtful itineraries shaped around your pace, interests, and idea of a good day.',
    'serviceHolidays',
    1,
    true
  ),
  (
    '10000000-0000-4000-8000-000000000002',
    'flights',
    'Flights',
    'Clear options for every connection.',
    'Clear options and considered connections, with support from take-off to landing.',
    'serviceFlights',
    2,
    true
  ),
  (
    '10000000-0000-4000-8000-000000000003',
    'stays',
    'Stays',
    'Places that make a journey feel easy.',
    'Places with a sense of place, chosen to make every part of the journey feel easy.',
    'serviceStays',
    3,
    true
  ),
  (
    '10000000-0000-4000-8000-000000000004',
    'groups',
    'Groups',
    'Well-organised trips that bring everyone together.',
    'Well-organised trips that bring everyone together without losing the little details.',
    'serviceGroups',
    4,
    true
  )
on conflict do nothing;

insert into public.offices (
  id,
  name,
  city,
  country,
  country_code,
  address,
  email,
  phone,
  sort_order,
  is_published
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    'India Office',
    'Mumbai',
    'India',
    '356',
    'Fort, Mumbai, Maharashtra',
    'india@example.com',
    null,
    1,
    true
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    'United Kingdom Office',
    'London',
    'United Kingdom',
    '826',
    'Mayfair, London',
    'london@example.com',
    null,
    2,
    true
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    'United States Office',
    'New York',
    'United States',
    '840',
    'Manhattan, New York',
    'newyork@example.com',
    null,
    3,
    true
  ),
  (
    '20000000-0000-4000-8000-000000000004',
    'Singapore Office',
    'Singapore',
    'Singapore',
    '702',
    'Downtown Core, Singapore',
    'singapore@example.com',
    null,
    4,
    true
  )
on conflict do nothing;

insert into public.stats (
  id,
  label,
  value,
  suffix,
  prefix,
  sort_order,
  is_published
)
values
  (
    '30000000-0000-4000-8000-000000000001',
    'Happy travellers',
    12000,
    '+',
    '',
    1,
    true
  ),
  (
    '30000000-0000-4000-8000-000000000002',
    'Destinations',
    60,
    '+',
    '',
    2,
    true
  ),
  (
    '30000000-0000-4000-8000-000000000003',
    'of experience',
    10,
    '+ years',
    '',
    3,
    true
  )
on conflict do nothing;

insert into public.posts (
  id,
  slug,
  title,
  category,
  excerpt,
  body,
  cover_path,
  published_at,
  is_published
)
values
  (
    '40000000-0000-4000-8000-000000000001',
    'making-room-for-slow-travel',
    'Making room for slow travel',
    'PLACEHOLDER - Travel notes',
    'A little more time in one place can turn a good itinerary into a journey you remember.',
    'PLACEHOLDER: A little more time in one place can turn a good itinerary into a journey you remember.'
      || E'\n\n'
      || 'PLACEHOLDER: This sample article is here to demonstrate the editorial page and will be replaced with approved travel advice.',
    null,
    '2026-02-18 09:00:00+00',
    true
  ),
  (
    '40000000-0000-4000-8000-000000000002',
    'the-details-that-make-a-journey',
    'The details that make a journey',
    'PLACEHOLDER - From our team',
    'From the first conversation to the final transfer, thoughtful planning lives in the small things.',
    'PLACEHOLDER: From the first conversation to the final transfer, thoughtful planning lives in the small things.'
      || E'\n\n'
      || 'PLACEHOLDER: This sample article demonstrates paragraph rendering without storing or rendering raw HTML.',
    null,
    '2026-01-27 09:00:00+00',
    true
  ),
  (
    '40000000-0000-4000-8000-000000000003',
    'seeing-a-destination-beyond-peak-season',
    'Seeing a destination beyond peak season',
    'PLACEHOLDER - Inspiration',
    'A different time of year can bring a gentler rhythm, more space, and a fresh point of view.',
    'PLACEHOLDER DRAFT: A different time of year can bring a gentler rhythm, more space, and a fresh point of view.'
      || E'\n\n'
      || 'PLACEHOLDER DRAFT: This unpublished sample exists to verify that public reads do not expose drafts.',
    null,
    '2025-12-12 09:00:00+00',
    false
  )
on conflict do nothing;

insert into public.site_settings (
  id,
  whatsapp_number,
  contact_email,
  phone,
  address,
  tagline,
  social_links,
  highlighted_countries
)
values (
  1,
  '+15550100100',
  'hello@example.com',
  '+15550100100',
  'Address to be supplied',
  'PLACEHOLDER: Journeys made personal.',
  '{
    "Instagram": "https://www.instagram.com/",
    "LinkedIn": "https://www.linkedin.com/"
  }'::jsonb,
  array['356', '826', '840', '702', '784', '250', '380', '392', '764', '036']
)
on conflict do nothing;

update public.site_settings
set
  tagline = coalesce(nullif(btrim(tagline), ''), 'PLACEHOLDER: Journeys made personal.'),
  social_links = case
    when social_links = '{}'::jsonb then
      '{
        "Instagram": "https://www.instagram.com/",
        "LinkedIn": "https://www.linkedin.com/"
      }'::jsonb
    else social_links
  end,
  highlighted_countries = case
    when cardinality(highlighted_countries) = 0 then
      array['356', '826', '840', '702', '784', '250', '380', '392', '764', '036']
    else highlighted_countries
  end
where id = 1
  and (
    tagline is null
    or btrim(tagline) = ''
    or social_links = '{}'::jsonb
    or cardinality(highlighted_countries) = 0
  );
