export const BRAND_NAME = "HorseBees";
export const SITE_NAME = BRAND_NAME;

export const SITE_CONTACT = {
  email: "hello@example.com",
  phones: [
    { label: "+1 (555) 010-0100", href: "tel:+15550100100" },
    { label: "+44 20 7946 0958", href: "tel:+442079460958" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  credit: "Thoughtfully designed journeys · Site credit placeholder",
} as const;

export const NAVIGATION_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/news", label: "News" },
  { href: "/plan-your-trip", label: "Plan Your Trip" },
] as const;
