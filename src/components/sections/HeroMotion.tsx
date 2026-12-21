"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useRef, type ReactNode } from "react";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

function readMotionNumber(name: string) {
  const value = Number.parseFloat(
    window.getComputedStyle(document.documentElement).getPropertyValue(name),
  );
  if (!Number.isFinite(value)) {
    throw new Error(`Missing numeric motion token: ${name}`);
  }
  return value;
}

function readMotionLength(name: string) {
  const value = window.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!value) {
    throw new Error(`Missing motion token: ${name}`);
  }
  return value;
}

export function HeroMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const animateHero = useCallback(() => {
    const scope = scopeRef.current;
    const section = scope?.closest<HTMLElement>(".hero");
    const image = section?.querySelector<HTMLElement>("[data-hero-media]");
    const title = scope?.querySelector<HTMLElement>("[data-hero-title]");
    const copy = scope?.querySelector<HTMLElement>("[data-hero-copy]");
    const cue = scope?.querySelector<HTMLElement>("[data-hero-scroll]");

    if (!section || !image || !title || !copy || !cue) return;

    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) {
      gsap.fromTo(
        scope,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: readMotionNumber("--motion-fade-seconds") },
      );
      return;
    }

    const revealDuration = readMotionNumber("--motion-hero-reveal-seconds");
    const riseDistance = readMotionLength("--motion-hero-rise-distance");

    gsap
      .timeline()
      .fromTo(
        image,
        { scale: readMotionNumber("--motion-hero-start-scale") },
        {
          scale: 1,
          duration: readMotionNumber("--motion-hero-settle-seconds"),
          ease: "power2.out",
        },
      )
      .fromTo(
        title,
        { autoAlpha: 0, y: riseDistance },
        { autoAlpha: 1, y: 0, duration: revealDuration, ease: "power3.out" },
        "<",
      )
      .fromTo(
        copy,
        { autoAlpha: 0, y: riseDistance },
        { autoAlpha: 1, y: 0, duration: revealDuration, ease: "power3.out" },
        ">-0.35",
      )
      .fromTo(
        cue,
        { autoAlpha: 0, y: riseDistance },
        { autoAlpha: 1, y: 0, duration: revealDuration, ease: "power3.out" },
        ">-0.55",
      );

    gsap.to(image, {
      y: () => window.innerHeight * readMotionNumber("--motion-hero-image-parallax-ratio"),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: readMotionNumber("--motion-scroll-smoothing"),
      },
    });

    gsap.to(scope, {
      y: () => -window.innerHeight * readMotionNumber("--motion-hero-content-parallax-ratio"),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: readMotionNumber("--motion-scroll-smoothing"),
      },
    });
  }, [reducedMotion]);

  useGsap(animateHero, scopeRef);

  return (
    <div className="hero__motion" ref={scopeRef}>
      {children}
    </div>
  );
}
