"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useRef, type ReactNode } from "react";
import { readMotionNumber } from "@/lib/motion/tokens";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

export function StatsMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const animateStats = useCallback(() => {
    const scope = scopeRef.current;
    const section = scope?.closest<HTMLElement>(".stats");
    if (!scope || !section) return;

    gsap.registerPlugin(ScrollTrigger);
    const formatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
    const counters = Array.from(scope.querySelectorAll<HTMLElement>("[data-stat-counter]")).map(
      (element) => {
        const value = Number(element.dataset.statValue);
        if (!Number.isFinite(value) || value < 0) {
          throw new Error("Every stats counter needs a non-negative numeric data-stat-value.");
        }

        return { element, value };
      },
    );

    if (reducedMotion) {
      counters.forEach(({ element, value }) => {
        element.textContent = formatter.format(value);
      });
      gsap.fromTo(
        scope,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: readMotionNumber("--motion-fade-seconds") },
      );
      return;
    }

    const start = `top ${readMotionNumber("--motion-stats-reveal-start")}%`;
    const lineDuration = readMotionNumber("--motion-stats-line-seconds");
    const lineStagger = readMotionNumber("--motion-stats-line-stagger-seconds");
    const lines = Array.from(scope.querySelectorAll<HTMLElement>("[data-stats-line]"));
    const horizontalLines = lines.filter((line) => line.dataset.axis === "horizontal");
    const verticalLines = lines.filter((line) => line.dataset.axis === "vertical");

    if (horizontalLines.length > 0) {
      gsap.fromTo(
        horizontalLines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: lineDuration,
          stagger: lineStagger,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start, once: true },
        },
      );
    }

    if (verticalLines.length > 0) {
      gsap.fromTo(
        verticalLines,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: lineDuration,
          stagger: lineStagger,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start, once: true },
        },
      );
    }

    counters.forEach(({ element, value }) => {
      const progress = { value: 0 };
      gsap.to(progress, {
        value,
        duration: readMotionNumber("--motion-stats-count-seconds"),
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = formatter.format(Math.round(progress.value));
        },
        scrollTrigger: { trigger: section, start, once: true },
      });
    });
  }, [reducedMotion]);

  useGsap(animateStats, scopeRef);

  return (
    <div className="stats__inner" ref={scopeRef}>
      {children}
    </div>
  );
}
