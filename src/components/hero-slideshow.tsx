"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SLIDES = [
  { src: "/images/hero-caregiver.jpg", alt: "Smiling caregiver sitting with an older woman at home", pos: "58% 40%", caption: "Personal care" },
  { src: "/images/companionship.jpg", alt: "Caregiver and an older woman laughing together", pos: "50% 35%", caption: "Companionship" },
  { src: "/images/caregiver-home.jpg", alt: "Caregiver sitting with an older man at home, both smiling", pos: "40% 30%", caption: "Care at home" },
  { src: "/images/daily-living.jpg", alt: "Caregiver helping older adults with an activity", pos: "50% 40%", caption: "Daily living" },
];

/** Cross-fading hero photos with a slow zoom; pauses on hover, tap dots to jump. */
export function HeroSlideshow() {
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div className="absolute inset-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {SLIDES.map((s, n) => (
        <Image
          key={s.src}
          src={s.src}
          alt={n === i ? s.alt : ""}
          fill
          priority={n === 0}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className={cn(
            "object-cover transition-[opacity,transform] ease-out",
            n === i ? "opacity-100 scale-105 duration-[1200ms,6000ms]" : "opacity-0 scale-100 duration-[1200ms,1200ms]"
          )}
          style={{ objectPosition: s.pos }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />
      <div className="absolute bottom-5 right-5 flex items-center gap-3">
        <span key={i} className="animate-fade-in text-sm font-semibold text-white drop-shadow">{SLIDES[i].caption}</span>
        <div className="flex gap-1.5">
          {SLIDES.map((s, n) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show photo: ${s.caption}`}
              onClick={() => setI(n)}
              className={cn("h-2 rounded-full transition-all", n === i ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
