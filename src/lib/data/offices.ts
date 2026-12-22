export type Office = {
  name: string;
  city: string;
  country: string;
  countryCode: string;
  address: string;
  email: string;
  phone: string | null;
};

export type GlobeCountry = {
  id: string;
  name: string;
  point?: readonly [number, number];
};

export const offices = [
  {
    name: "India Office",
    city: "Mumbai",
    country: "India",
    countryCode: "356",
    address: "Fort, Mumbai, Maharashtra",
    email: "india@example.com",
    phone: null,
  },
  {
    name: "United Kingdom Office",
    city: "London",
    country: "United Kingdom",
    countryCode: "826",
    address: "Mayfair, London",
    email: "london@example.com",
    phone: null,
  },
  {
    name: "United States Office",
    city: "New York",
    country: "United States",
    countryCode: "840",
    address: "Manhattan, New York",
    email: "newyork@example.com",
    phone: null,
  },
  {
    name: "Singapore Office",
    city: "Singapore",
    country: "Singapore",
    countryCode: "702",
    address: "Downtown Core, Singapore",
    email: "singapore@example.com",
    phone: null,
  },
] as const satisfies readonly Office[];

export const globeCountries: readonly GlobeCountry[] = [
  { id: "356", name: "India" },
  { id: "826", name: "United Kingdom" },
  { id: "840", name: "United States" },
  { id: "702", name: "Singapore", point: [103.8198, 1.3521] },
  { id: "784", name: "United Arab Emirates" },
  { id: "250", name: "France" },
  { id: "380", name: "Italy" },
  { id: "392", name: "Japan" },
  { id: "764", name: "Thailand" },
  { id: "036", name: "Australia" },
];
