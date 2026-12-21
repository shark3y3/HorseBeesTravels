"use client";

import { useSyncExternalStore } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import { IMAGE_MANIFEST } from "@/lib/images";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

function getDataSaverPreference() {
  return (navigator as NavigatorWithConnection).connection?.saveData ?? false;
}

function subscribeToDataSaver(callback: () => void) {
  const connection = (navigator as NavigatorWithConnection).connection;
  connection?.addEventListener("change", callback);
  return () => connection?.removeEventListener("change", callback);
}

export function HeroMedia({ videoSrc }: { videoSrc?: string }) {
  const reducedMotion = useReducedMotion();
  const dataSaver = useSyncExternalStore(
    subscribeToDataSaver,
    getDataSaverPreference,
    () => true,
  );
  const playVideo = Boolean(videoSrc) && !reducedMotion && !dataSaver;

  return (
    <div aria-hidden="true" className="hero__media" data-hero-media>
      <SiteImage
        className="hero__image"
        decorative
        fetchPriority="high"
        fill
        name="hero"
        preload
        sizes="100vw"
      />
      {playVideo && videoSrc ? (
        <video
          autoPlay
          className="hero__video"
          loop
          muted
          playsInline
          poster={IMAGE_MANIFEST.hero.src}
          preload="none"
          src={videoSrc}
        />
      ) : null}
    </div>
  );
}
