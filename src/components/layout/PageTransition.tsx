"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const { scrollToTop } = useSmoothScroll();

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    if (!window.location.hash) scrollToTop();
  }, [pathname, scrollToTop]);

  if (pathname?.startsWith("/admin")) return children;

  return (
    <div className="page-transition" key={pathname}>
      {children}
    </div>
  );
}
