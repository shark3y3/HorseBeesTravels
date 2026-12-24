"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { ABOUT_PHOTO_LAYOUT } from "@/lib/data/about-layout";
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
    if (
      !section ||
      !statement ||
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const frames = Array.from(section.querySelectorAll<HTMLElement>("[data-about-frame]"));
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
        start: `top ${readMotionNumber("--motion-about-line-start")}%`,
        end: `top ${readMotionNumber("--motion-about-line-end")}%`,
        scrub: readMotionNumber("--motion-scroll-smoothing"),
      },
    });
    const riseDistance = readMotionValue("--motion-about-line-rise");

    lines.forEach((line, index) => {
      statementReveal.fromTo(
        line,
        { autoAlpha: 0, y: riseDistance },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "none",
          stagger: readMotionNumber("--motion-about-word-stagger"),
        },
        index * readMotionNumber("--motion-about-line-stagger"),
      );
    });

    const compactMotion = window.matchMedia("(max-width: 1100px), (pointer: coarse)").matches;
    frames.forEach((frame) => {
      const photo = ABOUT_PHOTO_LAYOUT.find(({ name }) => name === frame.dataset.aboutPhoto);
      if (!photo) return;

      const offset = compactMotion ? photo.compactStartOffset : photo.startOffset;
      const x =
        photo.entryDirection === "left"
          ? `-${offset}`
          : photo.entryDirection === "right"
            ? offset
            : 0;
      const y = photo.entryDirection === "below" ? offset : 0;
      const clipStart = photo.clipReveal
        ? photo.entryDirection === "left"
          ? "inset(0% 100% 0% 0%)"
          : photo.entryDirection === "right"
            ? "inset(0% 0% 0% 100%)"
            : "inset(100% 0% 0% 0%)"
        : "inset(0% 0% 0% 0%)";
      const photoReveal = gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: `top ${readMotionNumber("--motion-about-photo-start")}%`,
          end: `top ${readMotionNumber("--motion-about-photo-end")}%`,
          scrub: readMotionNumber("--motion-scroll-smoothing"),
          invalidateOnRefresh: true,
        },
      });
      photoReveal.fromTo(
        frame,
        {
          x,
          y,
          scale: photo.startScale,
          autoAlpha: photo.startOpacity,
          clipPath: clipStart,
        },
        {
          x: 0,
          y: 0,
          scale: photo.endScale,
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "none",
        },
        photo.staggerDelay,
      );

      const image = frame.querySelector<HTMLElement>("[data-about-image]");
      if (!image) return;

      gsap.fromTo(
        image,
        { yPercent: 0 },
        {
          yPercent: () =>
            window.matchMedia("(max-width: 1100px), (pointer: coarse)").matches
              ? 0
              : photo.parallaxPercent,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top 45%",
            end: "bottom top",
            scrub: readMotionNumber("--motion-scroll-smoothing"),
            invalidateOnRefresh: true,
          },
        },
      );
    });
  }, [reducedMotion]);

  useGsap(animateAbout, sectionRef, { runOnMobile: true });

  return (
    <div className="about__inner" ref={sectionRef}>
      {children}
    </div>
  );
}
