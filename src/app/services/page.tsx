import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { SiteImage } from "@/components/ui/SiteImage";
import { getServices } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Travel services | HorseBees",
    description: "Explore the travel planning services offered by HorseBees.",
  };
}

async function ServicesContent() {
  const services = await getServices();

  return (
    <div className="services-page__list">
      {services.map((service, index) => (
        <NavbarThemeSection
          aria-labelledby={`service-${service.slug}`}
          className="services-page__service"
          key={service.slug}
          theme="dark"
        >
          <div className="services-page__media">
            <SiteImage
              className="services-page__image"
              fill
              name={service.image}
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="services-page__copy">
            <p className="services-page__eyebrow">
              {String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </p>
            <h2 id={`service-${service.slug}`}>{service.title}</h2>
            <p className="services-page__summary">{service.summary}</p>
            <p className="services-page__description">{service.description}</p>
            <Link
              className="editorial-cta__link services-page__link"
              href={`/plan-your-trip?service=${encodeURIComponent(service.slug)}`}
            >
              Plan your trip
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </NavbarThemeSection>
      ))}
    </div>
  );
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
          <p className="editorial-intro__eyebrow">Travel, thoughtfully arranged</p>
          <h1 className="editorial-intro__title" id="services-page-heading">
            The right details make all the difference.
          </h1>
          <p className="editorial-intro__lede">
            From the first idea to the journey home, we make planning feel personal.
          </p>
        </div>
      </NavbarThemeSection>
      <Suspense fallback={<ContentSkeleton variant="services-page" />}>
        <ServicesContent />
      </Suspense>
    </>
  );
}
