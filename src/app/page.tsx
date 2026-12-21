import { About } from "@/components/sections/About";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Hero } from "@/components/sections/Hero";
import { News } from "@/components/sections/News";
import { PinnedServices } from "@/components/sections/PinnedServices";
import { ServicesIntro } from "@/components/sections/ServicesIntro";
import { Stats } from "@/components/sections/Stats";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <ServicesIntro />
      <PinnedServices />
      <GlobalPresence />
      <News />
    </>
  );
}
