"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Office } from "@/lib/data/offices";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";
import { NavbarThemeSection } from "./NavbarThemeSection";

const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <p className="global-presence__map-loading">Preparing the world map…</p>,
});

export function GlobalPresence({
  offices,
  highlightedCountryIds,
}: {
  offices: readonly Office[];
  highlightedCountryIds: readonly string[];
}) {
  const [mapHost, setMapHost] = useState<HTMLDivElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [focusCountryId, setFocusCountryId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const mapCountryIds = useMemo(
    () => Array.from(new Set([...highlightedCountryIds, ...offices.map(({ countryCode }) => countryCode)])),
    [highlightedCountryIds, offices],
  );

  const mapHostRef = useCallback((node: HTMLDivElement | null) => {
    setMapHost(node);
  }, []);

  useEffect(() => {
    if (!mapHost) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(mapHost);
    return () => observer.disconnect();
  }, [mapHost]);

  const setFocusedCountry = (countryId: string | null) => setFocusCountryId(countryId);

  return (
    <NavbarThemeSection
      aria-labelledby="global-presence-heading"
      className="global-presence"
      id="global-presence"
      theme="light"
    >
      <div className="global-presence__inner">
        <header className="global-presence__header">
          <p className="global-presence__eyebrow">Across the miles</p>
          <h2 className="global-presence__heading" id="global-presence-heading">
            A world of possibility, <span>within reach.</span>
          </h2>
        </header>
        <div aria-label="Our offices" className="global-presence__offices" role="group">
          {offices.map((office) => (
            <article
              className="global-presence__office"
              key={office.countryCode}
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget) &&
                  !event.currentTarget.matches(":hover")
                ) {
                  setFocusedCountry(null);
                }
              }}
              onFocus={() => setFocusedCountry(office.countryCode)}
              onMouseEnter={() => setFocusedCountry(office.countryCode)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.matches(":focus-within")) {
                  setFocusedCountry(null);
                }
              }}
            >
              <p className="global-presence__country">{office.country}</p>
              <h3>{office.city}</h3>
              <address>{office.address}</address>
              <a href={`mailto:${office.email}`}>{office.email}</a>
            </article>
          ))}
        </div>
        <div className="global-presence__map" ref={mapHostRef}>
          {shouldLoadMap ? (
            <Globe
              focusCountryId={focusCountryId}
              highlightedCountryIds={mapCountryIds}
              reducedMotion={reducedMotion}
            />
          ) : (
            <p className="global-presence__map-loading">A world connected by thoughtful travel.</p>
          )}
        </div>
      </div>
    </NavbarThemeSection>
  );
}
