"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useRef, type ReactNode } from "react";
import { readMotionNumber } from "@/lib/motion/tokens";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

export function NewsMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const animateRows = useCallback(() => {
    const scope = scopeRef.current;
    const section = scope?.closest<HTMLElement>(".news-section");
    const rows = scope?.querySelectorAll<HTMLElement>("[data-news-row]");
    if (!scope || !section || !rows || reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      rows,
      {
        autoAlpha: 0,
        y: readMotionNumber("--motion-news-row-rise-px"),
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: readMotionNumber("--motion-fade-seconds"),
        stagger: readMotionNumber("--motion-news-row-stagger-seconds"),
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: `top ${readMotionNumber("--motion-news-reveal-start")}%`,
          once: true,
        },
      },
    );
  }, [reducedMotion]);

  useGsap(animateRows, scopeRef);

  return (
    <div className="news-section__inner" ref={scopeRef}>
      {children}
    </div>
  );
}
