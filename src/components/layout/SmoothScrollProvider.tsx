"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type SmoothScrollControls = {
  setPaused: (paused: boolean) => void;
  scrollTo: (position: number) => void;
  scrollToTop: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollControls | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (isAdmin) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);

    return () => preference.removeEventListener("change", updatePreference);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) return;
    if (reducedMotion) {
      ScrollTrigger.update();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ anchors: true, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isAdmin, reducedMotion]);

  const setPaused = useCallback((paused: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  const scrollToTop = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { force: true, immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const scrollTo = useCallback((position: number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(position, { force: true, immediate: true });
    } else {
      window.scrollTo(0, position);
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ setPaused, scrollTo, scrollToTop }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error("useSmoothScroll must be used within SmoothScrollProvider.");
  }

  return context;
}
