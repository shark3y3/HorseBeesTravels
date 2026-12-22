import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { About } from "@/components/sections/About";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { Stats } from "@/components/sections/Stats";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { getOffices, getSiteSettings, getStats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About | HorseBees",
  description: "Meet HorseBees and discover our thoughtful approach to travel planning.",
};

async function StatsContent() {
  return <Stats stats={await getStats()} />;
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

export default function AboutPage() {
  return (
    <>
      <NavbarThemeSection
        aria-labelledby="about-page-heading"
        className="editorial-intro"
        theme="dark"
      >
        <div className="editorial-intro__inner">
          <p className="editorial-intro__eyebrow">About HorseBees</p>
          <h1 className="editorial-intro__title" id="about-page-heading">
            Good journeys begin with a good conversation.
          </h1>
          <p className="editorial-intro__lede">
            We bring care, curiosity, and considered details to every trip we plan.
          </p>
        </div>
      </NavbarThemeSection>
      <About />
      <Suspense fallback={<ContentSkeleton variant="stats" />}>
        <StatsContent />
      </Suspense>
      <Suspense fallback={<ContentSkeleton variant="global-presence" />}>
        <GlobalPresenceContent />
      </Suspense>
      <NavbarThemeSection
        aria-labelledby="about-cta-heading"
        className="editorial-cta"
        theme="light"
      >
        <div className="editorial-cta__inner">
          <p className="editorial-cta__eyebrow">Your next chapter</p>
          <h2 id="about-cta-heading">Shall we start planning?</h2>
          <Link className="editorial-cta__link" href="/plan-your-trip">
            Plan your trip
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </NavbarThemeSection>
    </>
  );
}
