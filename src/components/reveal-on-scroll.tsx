"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Fades and lifts page blocks into view as the visitor scrolls.
 * Only blocks that start below the fold are animated, so nothing flickers on load,
 * and it is skipped entirely for people who prefer reduced motion.
 */
const TARGETS = [
  "main section > .container > *",
  "main section .grid > *",
  "main [data-reveal]",
].join(",");

export function RevealOnScroll() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const fold = window.innerHeight;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.closest("[data-no-reveal]") && el.getBoundingClientRect().top > fold * 0.9
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("rv-in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    for (const el of els) {
      // Stagger siblings in a grid a little
      const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--rv-delay", `${Math.min(idx, 5) * 70}ms`);
      el.classList.add("rv");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of els) el.classList.remove("rv", "rv-in");
    };
  }, [pathname]);

  return null;
}
