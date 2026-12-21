"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollTriggerRefresh() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const images = Array.from(document.querySelectorAll("img"));
    let disposed = false;
    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };

    images.forEach((image) => {
      image.addEventListener("load", refresh);
      image.addEventListener("error", refresh);
    });
    refresh();
    void document.fonts.ready.then(refresh);

    return () => {
      disposed = true;
      images.forEach((image) => {
        image.removeEventListener("load", refresh);
        image.removeEventListener("error", refresh);
      });
    };
  }, []);

  return null;
}
