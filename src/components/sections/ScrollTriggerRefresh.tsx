"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const REFRESH_DEBOUNCE_MS = 120;

export function ScrollTriggerRefresh() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const images = Array.from(document.querySelectorAll("img"));
    let disposed = false;
    let refreshTimeout: number | undefined;
    const scheduleRefresh = () => {
      if (disposed) return;
      if (refreshTimeout !== undefined) window.clearTimeout(refreshTimeout);
      refreshTimeout = window.setTimeout(() => {
        refreshTimeout = undefined;
        if (!disposed) ScrollTrigger.refresh();
      }, REFRESH_DEBOUNCE_MS);
    };

    images.forEach((image) => {
      image.addEventListener("load", scheduleRefresh);
      image.addEventListener("error", scheduleRefresh);
    });
    scheduleRefresh();
    void document.fonts.ready.then(scheduleRefresh);

    return () => {
      disposed = true;
      if (refreshTimeout !== undefined) window.clearTimeout(refreshTimeout);
      images.forEach((image) => {
        image.removeEventListener("load", scheduleRefresh);
        image.removeEventListener("error", scheduleRefresh);
      });
    };
  }, []);

  return null;
}
