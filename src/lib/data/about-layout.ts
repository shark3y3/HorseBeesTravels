import type { SiteImageName } from "@/lib/images";

type AboutPhotoLayout = {
  name: SiteImageName;
  slot: "photo-a" | "photo-b" | "photo-c";
  width: string;
  aspectRatio: number;
  sizes: string;
};

export const ABOUT_PHOTO_LAYOUT = [
  {
    name: "about1",
    slot: "photo-a",
    width: "clamp(7rem, 14vw, 17rem)",
    aspectRatio: 1.2,
    sizes: "(max-width: 700px) 42vw, (max-width: 1100px) 22vw, 14vw",
  },
  {
    name: "about2",
    slot: "photo-b",
    width: "clamp(8rem, 18vw, 19rem)",
    aspectRatio: 1.45,
    sizes: "(max-width: 700px) 44vw, (max-width: 1100px) 22vw, 18vw",
  },
  {
    name: "about3",
    slot: "photo-c",
    width: "clamp(7rem, 15vw, 18rem)",
    aspectRatio: 0.78,
    sizes: "(max-width: 700px) 40vw, (max-width: 1100px) 22vw, 15vw",
  },
] as const satisfies readonly AboutPhotoLayout[];
