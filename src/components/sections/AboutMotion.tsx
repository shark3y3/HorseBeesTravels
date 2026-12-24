"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { readMotionNumber, readMotionValue } from "@/lib/motion/tokens";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

export function AboutMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const section = sectionRef.current;
    if (!section) return;

    let frameId: number | undefined;
    const checkForOverlap = () => {
      frameId = undefined;
      const copy = section.querySelector<HTMLElement>("[data-about-copy]");
      if (!copy) return;
      const copyBounds = copy.getBoundingClientRect();

      section.querySelectorAll<HTMLElement>("[data-about-frame]").forEach((photo) => {
        const bounds = photo.getBoundingClientRect();
        const intersects =
          bounds.left < copyBounds.right &&
          bounds.right > copyBounds.left &&
          bounds.top < copyBounds.bottom &&
          bounds.bottom > copyBounds.top;
        if (intersects) {
          console.warn("About layout overlap detected between the statement and a photo.", {
            copy: copyBounds,
            photo: bounds,
          });
        }
      });
    };
    const scheduleCheck = () => {
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(checkForOverlap);
    };

    scheduleCheck();
    window.addEventListener("load", scheduleCheck);
    window.addEventListener("resize", scheduleCheck);
    return () => {
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
      window.removeEventListener("load", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, []);

  const animateAbout = useCallback(() => {
    const section = sectionRef.current;
    const statement = section?.querySelector<HTMLElement>("[data-about-statement]");
    if (!section || !statement) return;

    gsap.registerPlugin(ScrollTrigger);
    const frames = Array.from(section.querySelectorAll<HTMLElement>("[data-about-frame]"));
    const images = Array.from(section.querySelectorAll<HTMLElement>("[data-about-image]"));
    const fadeDuration = readMotionNumber("--motion-fade-seconds");

    if (reducedMotion) {
      gsap.fromTo(
        statement,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: fadeDuration,
          scrollTrigger: {
            trigger: statement,
            start: `top ${readMotionNumber("--motion-about-reveal-start")}%`,
            once: true,
          },
        },
      );
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: fadeDuration,
            scrollTrigger: {
              trigger: frame,
              start: `top ${readMotionNumber("--motion-about-reveal-start")}%`,
              once: true,
            },
          },
        );
      });
      return;
    }

    const words = Array.from(statement.querySelectorAll<HTMLElement>("[data-split-word]"));
    const lines: HTMLElement[][] = [];
    words.forEach((word) => {
      const currentLine = lines.find((line) => line[0]?.offsetTop === word.offsetTop);
      if (currentLine) {
        currentLine.push(word);
      } else {
        lines.push([word]);
      }
    });

    const statementReveal = gsap.timeline({
      scrollTrigger: {
        trigger: statement,
        start: `top ${readMotionNumber("--motion-about-reveal-start")}%`,
        end: `top ${readMotionNumber("--motion-about-reveal-end")}%`,
        scrub: readMotionNumber("--motion-scroll-smoothing"),
      },
    });
    const riseDistance = readMotionValue("--motion-hero-rise-distance");

    lines.forEach((line) => {
      statementReveal.fromTo(
        line,
        { autoAlpha: 0, y: riseDistance },
        {
          autoAlpha: 1,
          y: 0,
          duration: readMotionNumber("--motion-about-line-reveal-seconds"),
          stagger: readMotionNumber("--motion-about-word-stagger-seconds"),
        },
        ">",
      );
    });

    frames.forEach((frame) => {
      gsap.fromTo(
        frame,
        { autoAlpha: 0, y: riseDistance },
        {
          autoAlpha: 1,
          y: 0,
          duration: readMotionNumber("--motion-about-image-reveal-seconds"),
          scrollTrigger: {
            trigger: frame,
            start: `top ${readMotionNumber("--motion-about-reveal-start")}%`,
            once: true,
          },
        },
      );
    });

    images.forEach((image) => {
      const speedToken = image.dataset.parallaxToken;
      if (!speedToken) return;

      gsap.to(image, {
        y: () => window.innerHeight * readMotionNumber(speedToken),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: readMotionNumber("--motion-scroll-smoothing"),
        },
      });
    });
  }, [reducedMotion]);

  useGsap(animateAbout, sectionRef);

  return (
    <div className="about__inner" ref={sectionRef}>
      {children}
    </div>
  );
}
