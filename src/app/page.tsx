import type { Metadata } from "next";
import { CoastalExperience } from "@/components/sections/CoastalExperience";

export const metadata: Metadata = {
  title: "HorseBees Travels | Thoughtful journeys",
  description:
    "Thoughtfully planned holidays, flights, stays, and group travel, shaped around you.",
};

export default function HomePage() {
  return <CoastalExperience />;
}
