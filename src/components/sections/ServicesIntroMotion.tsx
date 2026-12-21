"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useRef, type ReactNode } from "react";
import { readMotionNumber, readMotionValue } from "@/lib/motion/tokens";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

export function ServicesIntroMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const animateIntro = useCallback(() => {
    const section = scopeRef.current;
    const image = section?.querySelector<HTMLElement>(".services-intro__image");
    const marquee = section?.querySelector<HTMLElement>(".services-intro__marquee");
    if (!section || !image || !marquee || reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      image,
      {
        clipPath: `inset(${readMotionValue("--motion-services-intro-inset")} round var(--image-radius))`,
      },
      {
        clipPath: "inset(0% 0% round 0px)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${window.innerHeight * (readMotionNumber("--motion-services-intro-scroll-vh") / 100)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      },
    );
    gsap.to(marquee, {
      autoAlpha: 0.72,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () =>
          `+=${window.innerHeight * (readMotionNumber("--motion-services-intro-scroll-vh") / 100)}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }, [reducedMotion]);

  useGsap(animateIntro, scopeRef);

  return (
    <section className="services-intro__stage" ref={scopeRef}>
      {children}
    </section>
  );
}
