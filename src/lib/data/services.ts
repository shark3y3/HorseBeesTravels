import type { SiteImageName } from "@/lib/images";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: SiteImageName;
};

export const services = [
  {
    slug: "holidays",
    title: "Holidays",
    summary: "Thoughtful itineraries, shaped around you.",
    description: "Thoughtful itineraries shaped around your pace, interests, and idea of a good day.",
    image: "serviceHolidays",
  },
  {
    slug: "flights",
    title: "Flights",
    summary: "Clear options for every connection.",
    description: "Clear options and considered connections, with support from take-off to landing.",
    image: "serviceFlights",
  },
  {
    slug: "stays",
    title: "Stays",
    summary: "Places that make a journey feel easy.",
    description: "Places with a sense of place, chosen to make every part of the journey feel easy.",
    image: "serviceStays",
  },
  {
    slug: "groups",
    title: "Groups",
    summary: "Well-organised trips that bring everyone together.",
    description: "Well-organised trips that bring everyone together without losing the little details.",
    image: "serviceGroups",
  },
] as const satisfies readonly Service[];
