export const IMAGE_MANIFEST = {
  hero: {
    src: "/images/hero.jpg",
    width: 6000,
    height: 4000,
    alt: "An airplane wing above the clouds at sunset",
  },
  about1: {
    src: "/images/about-1.jpg",
    width: 2745,
    height: 3660,
    alt: "Clouds beneath a wide blue sky",
  },
  about2: {
    src: "/images/about-2.jpg",
    width: 3579,
    height: 2013,
    alt: "Travellers waiting in a bright airport terminal",
  },
  about3: {
    src: "/images/about-3.jpg",
    width: 2958,
    height: 3944,
    alt: "An airplane wing above clouds at sunset",
  },
  statsBg: {
    src: "/images/stats-bg.jpg",
    width: 6000,
    height: 4000,
    alt: "An airplane wing above sunset clouds",
  },
  footerBg: {
    src: "/images/footer-bg.jpg",
    width: 2392,
    height: 2391,
    alt: "A distant view across the clouds",
  },
  newsBg: {
    src: "/images/news-bg.jpg",
    width: 6035,
    height: 3772,
    alt: "Clouds at dusk",
  },
  serviceFlights: {
    src: "/images/service-flights.jpg",
    width: 4863,
    height: 2736,
    alt: "An aircraft travelling above the clouds",
  },
  serviceGroups: {
    src: "/images/service-groups.jpg",
    width: 5571,
    height: 3714,
    alt: "Travellers exploring a new destination together",
  },
  serviceHolidays: {
    src: "/images/service-holidays.jpg",
    width: 4621,
    height: 3072,
    alt: "A peaceful holiday destination",
  },
  serviceStays: {
    src: "/images/service-stays.jpg",
    width: 4896,
    height: 3264,
    alt: "A welcoming place to stay",
  },
  servicesIntro: {
    src: "/images/services-intro.jpg",
    width: 7360,
    height: 4912,
    alt: "A scenic landscape beneath an open sky",
  },
} as const;

export type SiteImageName = keyof typeof IMAGE_MANIFEST;
