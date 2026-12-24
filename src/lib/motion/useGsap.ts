"use client";

import gsap from "gsap";
import { useLayoutEffect, type RefObject } from "react";

const GSAP_INIT_ROOT_MARGIN = "300px 0px";
const MOBILE_MOTION_QUERY = "(max-width: 700px)";

export function useGsap(
  callback: () => void,
  scope?: RefObject<Element | null>,
  options?: { runOnMobile?: boolean },
) {
  const runOnMobile = options?.runOnMobile ?? false;

  useLayoutEffect(() => {
    if (!scope) {
      const context = gsap.context(callback);
      return () => context.revert();
    }

    const element = scope?.current;
    if (!element) return;

    const mobileQuery = window.matchMedia(MOBILE_MOTION_QUERY);
    let observer: IntersectionObserver | undefined;
    let revertContext: (() => void) | undefined;
    const observeScope = () => {
      if ((mobileQuery.matches && !runOnMobile) || observer || revertContext) return;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer?.disconnect();
          observer = undefined;
          const context = gsap.context(callback, scope);
          revertContext = () => context.revert();
        },
        { rootMargin: GSAP_INIT_ROOT_MARGIN },
      );
      observer.observe(element);
    };
    const handleMotionChange = () => {
      if (mobileQuery.matches && !runOnMobile) {
        observer?.disconnect();
        observer = undefined;
        revertContext?.();
        revertContext = undefined;
      } else {
        observeScope();
      }
    };

    observeScope();
    mobileQuery.addEventListener("change", handleMotionChange);

    return () => {
      mobileQuery.removeEventListener("change", handleMotionChange);
      observer?.disconnect();
      revertContext?.();
    };
  }, [callback, runOnMobile, scope]);
}
