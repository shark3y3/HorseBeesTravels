"use client";

import gsap from "gsap";
import { useLayoutEffect, type RefObject } from "react";

export function useGsap(
  callback: () => void,
  scope?: RefObject<Element | null>,
) {
  useLayoutEffect(() => {
    const context = gsap.context(callback, scope);
    return () => context.revert();
  }, [callback, scope]);
}
