"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import {
  DESTINATION_GROUPS,
  type DestinationCard,
  type DestinationCategory,
} from "@/lib/destination-catalogue";
import styles from "./DestinationPackageCatalogue.module.css";

type Filter = "all" | DestinationCategory;

function DestinationCard({
  destination,
  index,
}: {
  destination: DestinationCard;
  index: number;
}) {
  return (
    <article className={styles.card} style={{ animationDelay: `${index * 65}ms` }}>
      <div className={styles.imageFrame}>
        <SiteImage
          className={styles.image}
          decorative
          fill
          name={destination.image}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
      </div>
      <div className={styles.cardBody}>
        <p className={styles.destinationMeta}>{destination.country} · Destination idea</p>
        <h3 className={styles.destinationTitle}>{destination.name}</h3>
        <p className={styles.destinationDescription}>{destination.description}</p>
        <Link
          aria-label={`More info about ${destination.name}`}
          className={styles.enquireLink}
          href={`/destinations/${destination.slug}`}
        >
          More Info
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export function DestinationPackageCatalogue() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const resultsRef = useRef<HTMLDivElement>(null);
  const visibleCategories =
    activeFilter === "all"
      ? DESTINATION_GROUPS
      : DESTINATION_GROUPS.filter(({ id }) => id === activeFilter);

  const selectFilter = (filter: Filter) => {
    setActiveFilter(filter);
    if (filter === activeFilter) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultsRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section aria-label="Travel destination ideas" className={styles.catalogue}>
      <div className={styles.inner}>
        <div aria-label="Filter destinations by category" className={styles.filters} role="group">
          {(
            [
              ["all", "All destinations"],
              ["india", "Explore India"],
              ["international", "International Escapes"],
            ] as const
          ).map(([filter, label]) => (
            <button
              aria-controls="package-results"
              aria-pressed={activeFilter === filter}
              className={styles.filterButton}
              key={filter}
              onClick={() => selectFilter(filter)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        <p className={styles.availabilityNote}>
          These are destination ideas, not a confirmed package or availability list. We&apos;ll
          confirm suitable options and details after your enquiry.
        </p>

        <div className={styles.results} id="package-results" ref={resultsRef}>
          {visibleCategories.map((category) => (
            <section
              aria-labelledby={`package-category-${category.id}`}
              className={styles.category}
              id={`packages-${category.id}`}
              key={`${category.id}-${activeFilter}`}
            >
              <header className={styles.categoryHeader}>
                <p className={styles.categoryEyebrow}>Destination ideas</p>
                <h2 className={styles.categoryTitle} id={`package-category-${category.id}`}>
                  {category.title}
                </h2>
                <p className={styles.categoryDescription}>{category.description}</p>
              </header>
              <div className={styles.grid}>
                {category.destinations.map((destination, index) => (
                  <DestinationCard
                    destination={destination}
                    index={index}
                    key={destination.name}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
