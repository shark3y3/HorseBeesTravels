import type { SiteImageName } from "@/lib/images";

export type DestinationCategory = "india" | "international";

export type DestinationCard = {
  slug: string;
  name: string;
  country: string;
  description: string;
  image: SiteImageName;
};

export type DestinationGroup = {
  id: DestinationCategory;
  title: string;
  description: string;
  destinations: readonly DestinationCard[];
};

export const DESTINATION_GROUPS: readonly DestinationGroup[] = [
  {
    id: "india",
    title: "Explore India",
    description: "A starting point for journeys across India, shaped around your interests.",
    destinations: [
      {
        slug: "kashmir",
        name: "Kashmir",
        country: "India",
        description: "Mountain landscapes and lakeside moments frame this destination idea.",
        image: "about1",
      },
      {
        slug: "goa",
        name: "Goa",
        country: "India",
        description: "A coastal escape with room for slow days and lively evenings.",
        image: "serviceHolidays",
      },
      {
        slug: "kerala",
        name: "Kerala",
        country: "India",
        description: "Green landscapes, backwaters and a gentler pace for a restorative escape.",
        image: "serviceStays",
      },
      {
        slug: "rajasthan",
        name: "Rajasthan",
        country: "India",
        description: "Historic cities, vivid architecture and wide desert horizons.",
        image: "newsBg",
      },
      {
        slug: "himachal-pradesh",
        name: "Himachal Pradesh",
        country: "India",
        description: "Mountain scenery, hill towns and time outdoors in the Himalayas.",
        image: "about3",
      },
      {
        slug: "manali",
        name: "Manali",
        country: "India",
        description: "A mountain getaway with Himalayan foothill scenery and room to slow down.",
        image: "servicesIntro",
      },
      {
        slug: "andaman",
        name: "Andaman",
        country: "India",
        description: "Island scenery, clear water and quiet stretches of coastline.",
        image: "serviceHolidays",
      },
      {
        slug: "meghalaya",
        name: "Meghalaya",
        country: "India",
        description: "Cloud-wrapped hills, waterfalls and lush green landscapes.",
        image: "about1",
      },
      {
        slug: "coorg",
        name: "Coorg",
        country: "India",
        description: "Coffee-growing hills, forested scenery and a slower country pace.",
        image: "serviceGroups",
      },
    ],
  },
  {
    id: "international",
    title: "International Escapes",
    description: "Explore ideas beyond India, with the details planned around you.",
    destinations: [
      {
        slug: "bali",
        name: "Bali",
        country: "Indonesia",
        description: "Tropical scenery, temples and coastal moments to shape around your interests.",
        image: "serviceHolidays",
      },
      {
        slug: "thailand",
        name: "Thailand",
        country: "Thailand",
        description: "Coastal islands, lively cities and a varied food scene.",
        image: "serviceStays",
      },
      {
        slug: "singapore",
        name: "Singapore",
        country: "Singapore",
        description: "A city break of skyline views, garden spaces and distinct neighbourhoods.",
        image: "about2",
      },
      {
        slug: "dubai",
        name: "Dubai",
        country: "United Arab Emirates",
        description: "A city escape mixing contemporary architecture, desert and waterfront.",
        image: "serviceStays",
      },
      {
        slug: "maldives",
        name: "Maldives",
        country: "Maldives",
        description: "Island scenery and open water for a slower-paced stay.",
        image: "serviceHolidays",
      },
      {
        slug: "switzerland",
        name: "Switzerland",
        country: "Switzerland",
        description: "Alpine landscapes, lake towns and scenic rail routes.",
        image: "newsBg",
      },
      {
        slug: "vietnam",
        name: "Vietnam",
        country: "Vietnam",
        description: "Historic cities, mountain scenery and long stretches of coastline.",
        image: "about2",
      },
      {
        slug: "malaysia",
        name: "Malaysia",
        country: "Malaysia",
        description: "City skylines, island scenery and cultural neighbourhoods.",
        image: "servicesIntro",
      },
      {
        slug: "europe",
        name: "Europe",
        country: "Multiple countries",
        description: "A broader itinerary across historic cities, landscapes and cultures.",
        image: "about3",
      },
    ],
  },
];

export const DESTINATION_CARDS = DESTINATION_GROUPS.flatMap(({ destinations }) => [
  ...destinations,
]);

export function getDestinationCard(slug: string): DestinationCard | undefined {
  return DESTINATION_CARDS.find((destination) => destination.slug === slug);
}
