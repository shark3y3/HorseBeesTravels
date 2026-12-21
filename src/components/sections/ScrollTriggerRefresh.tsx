"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollTriggerRefresh() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const images = Array.from(document.querySelectorAll("img"));
    const refresh = () => ScrollTrigger.refresh();

    images.forEach((image) => {
      if (image.complete) {
        refresh();
      } else {
        image.addEventListener("load", refresh);
      }
    });

    return () => images.forEach((image) => image.removeEventListener("load", refresh));
  }, []);

  return null;
}
