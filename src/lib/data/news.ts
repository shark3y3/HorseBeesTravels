export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
};

export type PostDetail = NewsPost & {
  body: string;
  coverPath: string | null;
};

export const news = [
  {
    id: "slow-travel",
    slug: "making-room-for-slow-travel",
    title: "Making room for slow travel",
    category: "Travel notes",
    date: "2026-02-18",
    excerpt:
      "A little more time in one place can turn a good itinerary into a journey you remember.",
  },
  {
    id: "journey-details",
    slug: "the-details-that-make-a-journey",
    title: "The details that make a journey",
    category: "From our team",
    date: "2026-01-27",
    excerpt:
      "From the first conversation to the final transfer, thoughtful planning lives in the small things.",
  },
  {
    id: "beyond-season",
    slug: "seeing-a-destination-beyond-peak-season",
    title: "Seeing a destination beyond peak season",
    category: "Inspiration",
    date: "2025-12-12",
    excerpt:
      "A different time of year can bring a gentler rhythm, more space, and a fresh point of view.",
  },
] as const satisfies readonly NewsPost[];
