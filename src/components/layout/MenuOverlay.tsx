"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type RefObject } from "react";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { IconButton } from "../ui/IconButton";

type MenuOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

const menuLinks = {
  email: "hello@example.com",
  phone: "+1 (555) 010-0100",
};

export function MenuOverlay({ isOpen, onClose, triggerRef }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { setPaused } = useSmoothScroll();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const overlay = overlayRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const backgroundElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-menu-background]"),
    );
    const previousInertStates = backgroundElements.map((element) => element.inert);

    document.body.style.overflow = "hidden";
    backgroundElements.forEach((element) => {
      element.inert = true;
    });
    setPaused(true);

    const focusableElements = () =>
      Array.from(
        overlay?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    const focusFrame = window.requestAnimationFrame(() => {
      (focusableElements()[0] ?? overlay)?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = focusableElements();

      if (focusable.length === 0) {
        event.preventDefault();
        overlay?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      backgroundElements.forEach((element, index) => {
        element.inert = previousInertStates[index];
      });
      setPaused(false);
      if (trigger?.isConnected) {
        trigger.focus();
      } else {
        previousFocus?.focus();
      }
    };
  }, [isOpen, onClose, setPaused, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          aria-label="Site navigation"
          aria-modal="true"
          className="menu-overlay"
          id="site-menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          role="dialog"
          tabIndex={-1}
          transition={{
            duration: reduceMotion ? 0 : 0.48,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="menu-overlay__inner">
            <div className="menu-overlay__top">
              <span className="menu-overlay__eyebrow">Explore</span>
              <IconButton
                aria-label="Close navigation menu"
                className="menu-overlay__close"
                onClick={onClose}
              >
                <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </IconButton>
            </div>
            <nav aria-label="Main navigation" className="menu-overlay__navigation">
              <ul>
                {NAVIGATION_ITEMS.map(({ href, label }, index) => (
                  <motion.li
                    key={href}
                    animate={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                    transition={{
                      delay: reduceMotion ? 0 : 0.08 + index * 0.055,
                      duration: reduceMotion ? 0 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      aria-current={pathname === href ? "page" : undefined}
                      href={href}
                      onClick={onClose}
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <Link className="button menu-overlay__cta" href="/plan-your-trip" onClick={onClose}>
              Plan your trip
            </Link>
            <div className="menu-overlay__contact">
              <a href={`mailto:${menuLinks.email}`}>{menuLinks.email}</a>
              <a href="tel:+15550100100">{menuLinks.phone}</a>
              <div className="menu-overlay__socials">
                <a href="https://www.instagram.com/" rel="noreferrer" target="_blank">
                  Instagram
                </a>
                <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
