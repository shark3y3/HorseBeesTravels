import { Suspense } from "react";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { About } from "@/components/sections/About";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Hero } from "@/components/sections/Hero";
import { News } from "@/components/sections/News";
import { PinnedServices } from "@/components/sections/PinnedServices";
import { ServicesIntro } from "@/components/sections/ServicesIntro";
import { Stats } from "@/components/sections/Stats";
import {
  getOffices,
  getPosts,
  getServices,
  getSiteSettings,
  getStats,
} from "@/lib/content";

async function StatsContent() {
  return <Stats stats={await getStats()} />;
}

async function ServicesContent() {
  return <PinnedServices services={await getServices()} />;
}

async function GlobalPresenceContent() {
  const [offices, settings] = await Promise.all([getOffices(), getSiteSettings()]);
  return (
    <GlobalPresence
      offices={offices}
      highlightedCountryIds={settings.highlightedCountries}
    />
  );
}

async function NewsContent() {
  return <News posts={await getPosts({ limit: 3, offset: 0 })} />;
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Suspense fallback={<ContentSkeleton variant="stats" />}>
        <StatsContent />
      </Suspense>
      <ServicesIntro />
      <Suspense fallback={<ContentSkeleton variant="services" />}>
        <ServicesContent />
      </Suspense>
      <Suspense fallback={<ContentSkeleton variant="global-presence" />}>
        <GlobalPresenceContent />
      </Suspense>
      <Suspense fallback={<ContentSkeleton variant="news" />}>
        <NewsContent />
      </Suspense>
    </>
  );
}
