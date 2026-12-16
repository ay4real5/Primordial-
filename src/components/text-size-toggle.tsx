"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const SIZES = [
  { label: "A", scale: "100%", name: "Normal text" },
  { label: "A+", scale: "112.5%", name: "Large text" },
  { label: "A++", scale: "125%", name: "Extra large text" },
];

/** Lets visitors enlarge all text; the choice is remembered on their device. */
export function TextSizeToggle({ className }: { className?: string }) {
  const [size, setSize] = React.useState(0);

  React.useEffect(() => {
    const saved = Number(localStorage.getItem("pa-text-size") ?? 0);
    if (saved > 0 && saved < SIZES.length) setSize(saved);
  }, []);

  React.useEffect(() => {
    document.documentElement.style.fontSize = SIZES[size].scale;
    localStorage.setItem("pa-text-size", String(size));
  }, [size]);

  return (
    <div role="group" aria-label="Text size" className={cn("flex items-center rounded-full bg-muted p-1", className)}>
      {SIZES.map((s, i) => (
        <button
          key={s.label}
          type="button"
          onClick={() => setSize(i)}
          aria-pressed={size === i}
          aria-label={s.name}
          title={s.name}
          className={cn(
            "h-8 min-w-8 rounded-full px-2 font-heading font-bold transition-colors",
            i === 0 ? "text-xs" : i === 1 ? "text-sm" : "text-base",
            size === i ? "bg-white text-health-dark shadow-sm" : "text-muted-foreground hover:text-primary"
          )}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
