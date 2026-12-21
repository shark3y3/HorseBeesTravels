"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { services } from "@/lib/data/services";
import { readMotionNumber } from "@/lib/motion/tokens";
import { useGsap } from "@/lib/motion/useGsap";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";
import { NavbarThemeSection } from "./NavbarThemeSection";

export function PinnedServices() {
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const animateServices = useCallback(() => {
    const stage = stageRef.current;
    const section = stage?.closest<HTMLElement>(".services-panels");
    if (!stage || !section || reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const panels = Array.from(stage.querySelectorAll<HTMLElement>("[data-service-panel]"));
    const backgrounds = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-service-background]"),
    );
    const titles = Array.from(stage.querySelectorAll<HTMLElement>("[data-service-title]"));
    const progressFills = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-service-progress-fill]"),
    );
    const handoff = stage.querySelector<HTMLElement>("[data-service-handoff]");

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () =>
          `+=${window.innerHeight * (readMotionNumber("--motion-service-panel-scroll-vh") / 100) * services.length}`,
        pin: stage,
        scrub: readMotionNumber("--motion-service-panel-scrub-seconds"),
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (trigger) => {
          triggerRef.current = trigger;
          const nextIndex = Math.min(
            services.length - 1,
            Math.floor(trigger.progress * services.length),
          );
          if (activeIndexRef.current !== nextIndex) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setExpandedIndex(null);
          }
        },
        onRefresh: (trigger) => {
          triggerRef.current = trigger;
        },
      },
    });

    panels.forEach((panel, index) => {
      if (index === 0) {
        timeline.set(panel, { autoAlpha: 1 }, 0);
      } else {
        timeline.fromTo(
          panel,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: readMotionNumber("--motion-service-panel-transition-seconds"),
            ease: "power2.out",
          },
          index,
        );
      }

      if (index > 0) {
        timeline.to(
          panels[index - 1],
          {
            autoAlpha: 0,
            duration: readMotionNumber("--motion-service-panel-transition-seconds"),
          },
          index,
        );
      }

      timeline.fromTo(
        backgrounds[index],
        index === 0
          ? { autoAlpha: 0, scale: readMotionNumber("--motion-service-panel-image-scale") }
          : { scale: readMotionNumber("--motion-service-panel-image-scale") },
        index === 0
          ? { autoAlpha: 1, scale: 1, duration: 1, ease: "none" }
          : { scale: 1, duration: 1, ease: "none" },
        index,
      );
      timeline.fromTo(
        titles[index],
        { yPercent: readMotionNumber("--motion-service-panel-title-rise-percent") },
        {
          yPercent: 0,
          duration: readMotionNumber("--motion-service-panel-title-seconds"),
          ease: "power3.out",
        },
        index,
      );
      timeline.fromTo(
        progressFills[index],
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "none" },
        index,
      );
    });

    if (handoff) {
      timeline.to(
        handoff,
        {
          autoAlpha: 0,
          duration: 1,
        },
        0,
      );
    }
  }, [reducedMotion]);

  useGsap(animateServices, stageRef);

  const goToPanel = (index: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const panelProgress = (index + 0.5) / services.length;
    const position = trigger.start + (trigger.end - trigger.start) * panelProgress;
    scrollTo(position);
    ScrollTrigger.update();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    goToPanel(Math.max(0, Math.min(services.length - 1, activeIndex + direction)));
  };

  return (
    <NavbarThemeSection
      aria-label="Our services"
      className="services-panels"
      onKeyDown={handleKeyDown}
      theme="light"
    >
      <div className="services-panels__stage" ref={stageRef} tabIndex={-1}>
        <div aria-hidden="true" className="services-panels__handoff" data-service-handoff>
          <SiteImage decorative fill name="servicesIntro" sizes="100vw" />
        </div>
        {services.map((service, index) => (
          <article
            className="services-panels__panel"
            data-service-panel
            inert={!reducedMotion && index !== activeIndex}
            key={service.slug}
          >
            <div aria-hidden="true" className="services-panels__background">
              <SiteImage
                className="services-panels__image"
                data-service-background
                decorative
                fill
                name={service.image}
                sizes="100vw"
              />
            </div>
            <div aria-hidden="true" className="services-panels__scrim" />
            <div className="services-panels__content">
              <div className="services-panels__title-clip">
                <h2 className="services-panels__title" data-service-title>
                  {service.title}
                </h2>
              </div>
              <div className="services-panels__actions">
                <div className="services-panels__description-wrap">
                  <button
                    aria-expanded={expandedIndex === index}
                    aria-label={`${expandedIndex === index ? "Hide" : "Show"} ${service.title} description`}
                    className="services-panels__toggle"
                    onClick={() =>
                      setExpandedIndex((current) => (current === index ? null : index))
                    }
                    type="button"
                  >
                    <span aria-hidden="true">+</span>
                  </button>
                  <p className="services-panels__description" hidden={expandedIndex !== index}>
                    {service.description}
                  </p>
                </div>
                <Link
                  className="services-panels__enquiry"
                  href={`/plan-your-trip?service=${service.slug}`}
                >
                  Plan Your Trip
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
        <div aria-label="Choose a service panel" className="services-panels__progress" role="group">
          {services.map((service, index) => (
            <button
              aria-current={activeIndex === index ? "step" : undefined}
              aria-label={`Go to ${service.title} service panel`}
              className="services-panels__progress-button"
              key={service.slug}
              onClick={() => goToPanel(index)}
              type="button"
            >
              <span className="services-panels__progress-track">
                <span data-service-progress-fill className="services-panels__progress-fill" />
              </span>
            </button>
          ))}
        </div>
        <p aria-hidden="true" className="services-panels__scroll-cue">
          (Scroll)
        </p>
      </div>
    </NavbarThemeSection>
  );
}
