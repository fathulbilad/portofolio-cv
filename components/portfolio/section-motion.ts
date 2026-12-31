"use client";

import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";

export function useSectionMotion(container: RefObject<HTMLDivElement | null>, route: string, open: boolean) {
  useLayoutEffect(() => {
    if (!open || !container.current) return;
    const media = gsap.matchMedia(container.current);
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const content = container.current?.querySelector(".section-content");
      if (!content) return;
      gsap.fromTo(content, { y: 8, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.24, ease: "power2.out", clearProps: "transform,opacity",
      });
    });
    return () => media.revert();
  }, [container, route, open]);
}
