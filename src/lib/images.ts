export const IMAGE_MANIFEST = {
  hero: {
    src: "/images/hero.webp",
    width: 2400,
    height: 1600,
    alt: "An airplane wing above the clouds at sunset",
  },
  about1: {
    src: "/images/about-1.webp",
    width: 2400,
    height: 3200,
    alt: "Clouds beneath a wide blue sky",
  },
  about2: {
    src: "/images/about-2.webp",
    width: 2400,
    height: 1350,
    alt: "Travellers waiting in a bright airport terminal",
  },
  about3: {
    src: "/images/about-3.webp",
    width: 2400,
    height: 3200,
    alt: "An airplane wing above clouds at sunset",
  },
  statsBg: {
    src: "/images/stats-bg.webp",
    width: 2400,
    height: 1600,
    alt: "An airplane wing above sunset clouds",
  },
  footerBg: {
    src: "/images/footer-bg.webp",
    width: 2392,
    height: 2391,
    alt: "A distant view across the clouds",
  },
  newsBg: {
    src: "/images/news-bg.webp",
    width: 2400,
    height: 1500,
    alt: "Clouds at dusk",
  },
  serviceFlights: {
    src: "/images/service-flights.webp",
    width: 2400,
    height: 1350,
    alt: "An aircraft travelling above the clouds",
  },
  serviceGroups: {
    src: "/images/service-groups.webp",
    width: 2400,
    height: 1600,
    alt: "Travellers exploring a new destination together",
  },
  serviceHolidays: {
    src: "/images/service-holidays.webp",
    width: 2400,
    height: 1595,
    alt: "A peaceful holiday destination",
  },
  serviceStays: {
    src: "/images/service-stays.webp",
    width: 2400,
    height: 1600,
    alt: "A welcoming place to stay",
  },
  servicesIntro: {
    src: "/images/services-intro.webp",
    width: 2400,
    height: 1602,
    alt: "A scenic landscape beneath an open sky",
  },
} as const;

export type SiteImageName = keyof typeof IMAGE_MANIFEST;
