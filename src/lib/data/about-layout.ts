import type { SiteImageName } from "@/lib/images";

type AboutPhotoLayout = {
  name: SiteImageName;
  slot: "photo-a" | "photo-b" | "photo-c";
  width: string;
  aspectRatio: number;
  sizes: string;
  entryDirection: "left" | "right" | "below";
  startOffset: string;
  compactStartOffset: string;
  startScale: number;
  endScale: number;
  startOpacity: number;
  clipReveal: boolean;
  parallaxPercent: number;
  staggerDelay: number;
};

export const ABOUT_PHOTO_LAYOUT = [
  {
    name: "about1",
    slot: "photo-a",
    width: "clamp(7rem, 14vw, 17rem)",
    aspectRatio: 1.2,
    sizes: "(max-width: 700px) 42vw, (max-width: 1100px) 22vw, 14vw",
    entryDirection: "left",
    startOffset: "14vw",
    compactStartOffset: "7vw",
    startScale: 0.82,
    endScale: 1,
    startOpacity: 0,
    clipReveal: true,
    parallaxPercent: -7,
    staggerDelay: 0,
  },
  {
    name: "about2",
    slot: "photo-b",
    width: "clamp(8rem, 18vw, 19rem)",
    aspectRatio: 1.45,
    sizes: "(max-width: 700px) 44vw, (max-width: 1100px) 22vw, 18vw",
    entryDirection: "right",
    startOffset: "14vw",
    compactStartOffset: "7vw",
    startScale: 0.82,
    endScale: 1,
    startOpacity: 0,
    clipReveal: true,
    parallaxPercent: 7,
    staggerDelay: 0.14,
  },
  {
    name: "about3",
    slot: "photo-c",
    width: "clamp(7rem, 15vw, 18rem)",
    aspectRatio: 0.78,
    sizes: "(max-width: 700px) 40vw, (max-width: 1100px) 22vw, 15vw",
    entryDirection: "below",
    startOffset: "12vh",
    compactStartOffset: "6vh",
    startScale: 0.82,
    endScale: 1,
    startOpacity: 0,
    clipReveal: true,
    parallaxPercent: -7,
    staggerDelay: 0.28,
  },
] as const satisfies readonly AboutPhotoLayout[];
