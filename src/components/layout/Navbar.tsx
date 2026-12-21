"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_NAME } from "@/lib/constants";
import { IconButton } from "../ui/IconButton";
import { MenuOverlay } from "./MenuOverlay";

export function Navbar() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname: "", open: false });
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
      <MenuOverlay isOpen={menuOpen} onClose={closeMenu} triggerRef={menuButtonRef} />
    </>
  );
}
