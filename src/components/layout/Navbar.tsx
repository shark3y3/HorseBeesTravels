"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_NAME } from "@/lib/constants";
import { IconButton } from "../ui/IconButton";
import { MenuOverlay } from "./MenuOverlay";

const DesktopDock = dynamic(
  () =>
    import("./ThreeUIDockModule").then((module) => module.AnimatedTopDock),
  { ssr: false, loading: () => null },
);

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function scheduleIdle(callback: () => void) {
  const idleWindow = window as IdleWindow;
  if (idleWindow.requestIdleCallback) {
    const handle = idleWindow.requestIdleCallback(callback, { timeout: 1500 });
    return () => idleWindow.cancelIdleCallback?.(handle);
  }

  const handle = window.setTimeout(callback, 80);
  return () => window.clearTimeout(handle);
}

export function Navbar() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname: "", open: false });
  const [desktopDockEnabled, setDesktopDockEnabled] = useState(false);
  const [dockRequested, setDockRequested] = useState(false);
  const [sectionTheme, setSectionTheme] = useState<{
    pathname: string;
    theme: "light" | "dark";
  }>({ pathname: "", theme: "dark" });
  const menuOpen = menuState.pathname === pathname && menuState.open;
  const theme = sectionTheme.pathname === pathname ? sectionTheme.theme : "dark";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuState({ pathname, open: false });
  }, [pathname]);
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const whatsappHref =
    number.length >= 7 && number.length <= 15 ? `https://wa.me/${number}` : null;

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateDockAvailability = () => {
      const desktopEligible = desktopQuery.matches && !reducedMotionQuery.matches;
      setDesktopDockEnabled(desktopEligible);
    };

    updateDockAvailability();
    desktopQuery.addEventListener("change", updateDockAvailability);
    reducedMotionQuery.addEventListener("change", updateDockAvailability);
    window.addEventListener("resize", updateDockAvailability, { passive: true });

    return () => {
      desktopQuery.removeEventListener("change", updateDockAvailability);
      reducedMotionQuery.removeEventListener("change", updateDockAvailability);
      window.removeEventListener("resize", updateDockAvailability);
    };
  }, []);

  const shouldLoadDock = desktopDockEnabled && !menuOpen && !dockRequested;
  const shouldRenderDock = desktopDockEnabled && !menuOpen && dockRequested;

  useEffect(() => {
    if (!shouldLoadDock) return undefined;

    let cancelled = false;
    const cancelIdle = scheduleIdle(() => {
      if (!cancelled) setDockRequested(true);
    });

    return () => {
      cancelled = true;
      cancelIdle();
    };
  }, [shouldLoadDock]);

  useEffect(() => {
    const themedSections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-navbar-theme]"),
    );
    if (themedSections.length === 0 || !("IntersectionObserver" in window)) return;

    const nav = document.querySelector<HTMLElement>(".site-nav");
    const navLine = nav?.getBoundingClientRect().bottom ?? 0;
    const updateTheme = () => {
      const activeSection = themedSections
        .filter((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= navLine && bounds.bottom > navLine;
        })
        .sort(
          (first, second) => first.getBoundingClientRect().top - second.getBoundingClientRect().top,
        )[0];

      setSectionTheme({
        pathname,
        theme: activeSection?.dataset.navbarTheme === "light" ? "light" : "dark",
      });
    };

    const observer = new IntersectionObserver(updateTheme, {
      rootMargin: `-${navLine}px 0px -70% 0px`,
      threshold: 0,
    });
    themedSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        className={`site-nav${theme === "light" ? " site-nav--light" : ""}`}
        data-menu-background
      >
        <nav aria-label="Primary navigation" className="site-nav__inner">
          <Link aria-label={`${SITE_NAME} home`} className="site-nav__logo" href="/">
            {SITE_NAME}
          </Link>
          <div className="site-nav__actions">
            <IconButton
              aria-controls={menuOpen ? "site-menu" : undefined}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="site-nav__menu-button"
              onClick={() => setMenuState({ pathname, open: !menuOpen })}
              ref={menuButtonRef}
            >
              <span aria-hidden="true" className="site-nav__hamburger">
                <span />
                <span />
              </span>
            </IconButton>
            <Link className="button site-nav__cta" href="/plan-your-trip">
              <span>Plan your trip</span>
              <svg aria-hidden="true" className="button__arrow" fill="none" viewBox="0 0 16 16">
                <path d="M2.5 8h10m-4-4 4 4-4 4" />
              </svg>
            </Link>
          </div>
        </nav>
      </header>
      {!shouldRenderDock && (
        <div
          className="desktop-nav-fallback"
          data-menu-background
        >
          <Link aria-label={`${SITE_NAME} home`} className="desktop-nav-fallback__brand" href="/">
            {SITE_NAME}
          </Link>
          <nav aria-label="Primary navigation" className="desktop-nav-fallback__links">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/news", label: "News" },
            ].map(({ href, label }) => (
              <Link
                aria-current={
                  pathname === href ||
                  (href !== "/" && pathname?.startsWith(`${href}/`))
                    ? "page"
                    : undefined
                }
                href={href}
                key={href}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="desktop-nav-fallback__actions">
            {whatsappHref && (
              <a href={whatsappHref} rel="noopener noreferrer" target="_blank">
                WhatsApp
              </a>
            )}
            <Link className="desktop-nav-fallback__cta" href="/plan-your-trip">
              <span>Plan your trip</span>
              <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
                <path d="M2.5 8h10m-4-4 4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
      )}
      {shouldRenderDock && (
        <div className="desktop-command-dock" data-menu-background>
          <DesktopDock
            className="desktop-command-dock__inner"
            key={pathname}
            variant="modern"
            proximity={122}
            spring={0.19}
            damping={0.7}
            widthGrowth={17}
            heightGrowth={16}
            drop={3.5}
          />
        </div>
      )}
      <MenuOverlay isOpen={menuOpen} onClose={closeMenu} triggerRef={menuButtonRef} />
    </>
  );
}
