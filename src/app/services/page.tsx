import Link from "next/link";
import type { Metadata } from "next";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { DestinationPackageCatalogue } from "@/components/sections/DestinationPackageCatalogue";
import styles from "./services-page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Travel packages | HorseBees",
    description:
      "Explore destination ideas in India and around the world, then enquire with HorseBees to plan your trip.",
  };
}

export default function ServicesPage() {
  return (
    <>
      <NavbarThemeSection
        aria-labelledby="services-page-heading"
        className="editorial-intro"
        theme="dark"
      >
        <div className="editorial-intro__inner">
          <p className="editorial-intro__eyebrow">Explore our packages</p>
          <h1 className="editorial-intro__title" id="services-page-heading">
            Find the journey that feels like yours.
          </h1>
          <p className="editorial-intro__lede">
            Discover thoughtfully curated holidays across India and around the world. Tell us what
            you have in mind, and we&apos;ll help plan the rest.
          </p>
        </div>
      </NavbarThemeSection>
      <DestinationPackageCatalogue />
      <NavbarThemeSection
        aria-labelledby="packages-cta-heading"
        className="editorial-cta"
        theme="light"
      >
        <div className="editorial-cta__inner">
          <p className="editorial-cta__eyebrow">Start planning</p>
          <h2 id="packages-cta-heading">Your next journey starts with an idea.</h2>
          <p className={styles.ctaDescription}>
            Have a destination in mind? Let HorseBees help you turn it into a memorable journey.
          </p>
          <Link className="editorial-cta__link" href="/plan-your-trip">
            Plan Your Trip
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </NavbarThemeSection>
    </>
  );
}
