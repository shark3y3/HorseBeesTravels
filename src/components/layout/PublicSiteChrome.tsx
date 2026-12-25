"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { WhatsAppButton } from "./WhatsAppButton";

export function PublicSiteChrome({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return children;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main data-menu-background id="main-content">
        {children}
      </main>
      <div data-menu-background>{footer}</div>
      <div data-menu-background>
        <WhatsAppButton />
      </div>
    </>
  );
}
