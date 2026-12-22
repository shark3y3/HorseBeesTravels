"use client";

import {
  geoCentroid,
  geoGraticule10,
  geoOrthographic,
  geoPath,
} from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { globeCountries } from "@/lib/data/offices";
import { readMotionNumber } from "@/lib/motion/tokens";

type GlobeProps = {
  focusCountryId: string | null;
  highlightedCountryIds: readonly string[];
  reducedMotion: boolean;
};

type DragStart = {
  x: number;
  y: number;
  rotation: [number, number, number];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNumberPair(value: unknown): value is [number, number] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    value.every((coordinate) => typeof coordinate === "number" && Number.isFinite(coordinate))
  );
}

function assertCountryTopology(value: unknown): asserts value is Topology {
  if (!isRecord(value) || value.type !== "Topology" || !Array.isArray(value.arcs)) {
    throw new Error("The bundled world-atlas file is not a valid topology.");
  }

  const objects = value.objects;
  const countries = isRecord(objects) ? objects.countries : null;
  const transform = value.transform;
  if (
    !isRecord(countries) ||
    countries.type !== "GeometryCollection" ||
    !Array.isArray(countries.geometries) ||
    !isRecord(transform) ||
    !isNumberPair(transform.scale) ||
    !isNumberPair(transform.translate)
  ) {
    throw new Error("The bundled world-atlas file is missing its country geometries or transform.");
  }
}

assertCountryTopology(worldAtlas);
const topology: Topology = worldAtlas;
const countryFeatures = feature(topology, topology.objects.countries);
if (countryFeatures.type !== "FeatureCollection") {
  throw new Error("The bundled world-atlas countries object must be a feature collection.");
}

const countryCollection = countryFeatures;
export default function Globe({
  focusCountryId,
  highlightedCountryIds,
  reducedMotion,
}: GlobeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragStartRef = useRef<DragStart | null>(null);
  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const rotationRef = useRef<[number, number, number]>([-25, -18, 0]);
  const [rotation, setRotation] = useState<[number, number, number]>([-25, -18, 0]);
  const highlightedIds = useMemo(() => new Set(highlightedCountryIds), [highlightedCountryIds]);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const mapPaths = useMemo(() => {
    const projection = geoOrthographic()
      .translate([320, 320])
      .scale(290)
      .clipAngle(90)
      .rotate(rotation);
    const path = geoPath(projection);
    const countries = countryCollection.features.map((country, index) => {
      const id = String(country.id ?? "");
      return {
        id,
        key: id || `country-${index}`,
        d: path(country) ?? "",
      };
    });
    const countryIds = new Set(countries.map(({ id }) => id));
    const markers = globeCountries.flatMap((country) => {
      if (!country.point || countryIds.has(country.id)) return [];
      const coordinates = projection([country.point[0], country.point[1]]);
      return coordinates ? [{ id: country.id, x: coordinates[0], y: coordinates[1] }] : [];
    });
    const graticulePath = path(geoGraticule10()) ?? "";

    return { countries, graticulePath, markers };
  }, [rotation]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const updateVisibility = ([entry]: IntersectionObserverEntry[]) => {
      isVisibleRef.current = entry.isIntersecting;
    };
    const observer = new IntersectionObserver(updateVisibility);
    observer.observe(svg);

    const onVisibilityChange = () => {
      const bounds = svg.getBoundingClientRect();
      isVisibleRef.current =
        !document.hidden && bounds.bottom > 0 && bounds.top < window.innerHeight;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let lastFrame = 0;
    let animationFrame = 0;
    if (!reducedMotion) {
      const frameInterval = 1000 / readMotionNumber("--motion-globe-max-fps");
      const rotationPerFrame = readMotionNumber("--motion-globe-degrees-per-frame");
      const tick = (time: number) => {
        animationFrame = window.requestAnimationFrame(tick);
        if (
          document.hidden ||
          focusCountryId !== null ||
          !isVisibleRef.current ||
          isHoveredRef.current ||
          dragStartRef.current ||
          time - lastFrame < frameInterval
        ) {
          return;
        }

        lastFrame = time;
        setRotation(([longitude, latitude]) => [
          longitude + rotationPerFrame,
          latitude,
          0,
        ]);
      };
      animationFrame = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [focusCountryId, reducedMotion]);

  useEffect(() => {
    if (!focusCountryId) return;
    const country = countryCollection.features.find(
      (featureItem) => String(featureItem.id ?? "") === focusCountryId,
    );
    const fallbackPoint = globeCountries.find(({ id }) => id === focusCountryId)?.point;
    let center: [number, number];
    if (country) {
      center = geoCentroid(country);
    } else if (fallbackPoint) {
      center = [fallbackPoint[0], fallbackPoint[1]];
    } else {
      return;
    }

    const [longitude, latitude] = center;
    const nextRotation: [number, number, number] = [-longitude, -latitude, 0];
    const frame = window.requestAnimationFrame(() => {
      rotationRef.current = nextRotation;
      setRotation(nextRotation);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focusCountryId]);

  const handlePointerDown = (event: PointerEvent<SVGSVGElement>) => {
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      rotation: rotationRef.current,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const dragStart = dragStartRef.current;
    if (!dragStart) return;

    const sensitivity = readMotionNumber("--motion-globe-drag-sensitivity");
    setRotation([
      dragStart.rotation[0] + (event.clientX - dragStart.x) * sensitivity,
      Math.max(
        -90,
        Math.min(90, dragStart.rotation[1] - (event.clientY - dragStart.y) * sensitivity),
      ),
      0,
    ]);
  };

  const stopDragging = () => {
    dragStartRef.current = null;
  };

  return (
    <svg
      aria-label="Orthographic map of the world highlighting our office and destination countries"
      className="global-presence__globe"
      onPointerCancel={stopDragging}
      onPointerDown={handlePointerDown}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      ref={svgRef}
      role="img"
      viewBox="0 0 640 640"
    >
      <circle className="global-presence__globe-ocean" cx="320" cy="320" r="290" />
      <path className="global-presence__globe-graticule" d={mapPaths.graticulePath} />
      {mapPaths.countries.map(({ d, id, key }) => (
        <path
          className={
            highlightedIds.has(id)
              ? "global-presence__globe-country global-presence__globe-country--highlighted"
              : "global-presence__globe-country"
          }
          d={d}
          key={key}
        />
      ))}
      {mapPaths.markers.map(({ id, x, y }) => (
        <circle
          className="global-presence__globe-country-marker"
          cx={x}
          cy={y}
          key={id}
          r="4"
        />
      ))}
      <title>Offices and destinations around the world</title>
    </svg>
  );
}
