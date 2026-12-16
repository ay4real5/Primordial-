"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Gives every element marked data-tilt a gentle 3D tilt and a soft light that
 * follows the mouse. Mouse only (not touch), and off for reduced motion.
 */
export function TiltCards() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups = cards.map((el) => {
      el.classList.add("tilt");
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
        el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        el.classList.add("tilt-on");
      };
      const leave = () => {
        el.classList.remove("tilt-on");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.classList.remove("tilt", "tilt-on");
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
