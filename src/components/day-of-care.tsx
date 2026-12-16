"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CheckCircle, Coffee, Moon, Sun, Sunset } from "lucide-react";

const DAY = [
  {
    id: "morning",
    label: "Morning",
    time: "8:00 am",
    icon: Coffee,
    img: "/images/caregiver-walker.jpg",
    alt: "Caregiver helping an older woman get up with her walker",
    title: "A gentle start to the day",
    items: ["Help getting up, washing and dressing", "A warm breakfast, made the way they like it", "Morning medication reminders"],
  },
  {
    id: "midday",
    label: "Midday",
    time: "12:00 pm",
    icon: Sun,
    img: "/images/daily-living.jpg",
    alt: "Caregiver helping older adults at the table",
    title: "Lunch, tidying and errands",
    items: ["Fresh, healthy lunch and plenty of fluids", "Light housekeeping and laundry", "A ride to appointments or the pharmacy"],
  },
  {
    id: "afternoon",
    label: "Afternoon",
    time: "3:00 pm",
    icon: Sunset,
    img: "/images/companionship.jpg",
    alt: "Caregiver and an older woman laughing together",
    title: "Company and things they love",
    items: ["Conversation, games, puzzles or a short walk", "Hobbies, music, or calling family", "A check on how they're feeling"],
  },
  {
    id: "evening",
    label: "Evening",
    time: "7:00 pm",
    icon: Moon,
    img: "/images/about-caregiver.jpg",
    alt: "Caregiver chatting warmly with an older woman in the evening",
    title: "Settled and safe for the night",
    items: ["Dinner and evening medication reminders", "Help getting ready for bed", "A quick update for the family"],
  },
];

/** Tap through a typical day; advances by itself until the visitor picks a time. */
export function DayOfCare() {
  const [i, setI] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!auto || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % DAY.length), 5500);
    return () => clearTimeout(t);
  }, [i, auto, visible]);

  const d = DAY[i];

  return (
    <div ref={ref} data-no-reveal>
      {/* Timeline tabs */}
      <div role="tablist" aria-label="Times of day" className="relative grid grid-cols-4 gap-2 sm:gap-4">
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 h-0.5 bg-health/15" />
        <div
          aria-hidden
          className="absolute left-[12.5%] top-6 h-0.5 bg-health transition-all duration-700"
          style={{ width: `${(i / (DAY.length - 1)) * 75}%` }}
        />
        {DAY.map((t, n) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={n === i}
            onClick={() => { setI(n); setAuto(false); }}
            className="relative flex flex-col items-center gap-2 text-center"
          >
            <span
              className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-background transition-all duration-300",
                n <= i ? "bg-health text-white" : "bg-white text-health ring-offset-0 shadow-sm",
                n === i && "scale-110 shadow-lg shadow-health/30"
              )}
            >
              <t.icon className="h-5 w-5" />
            </span>
            <span className={cn("font-heading text-sm sm:text-base font-semibold", n === i ? "text-primary" : "text-muted-foreground")}>
              {t.label}
            </span>
            <span className="hidden sm:block text-xs text-muted-foreground">{t.time}</span>
          </button>
        ))}
      </div>

      {/* Panel */}
      <div key={d.id} className="mt-10 grid md:grid-cols-2 overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-black/5 animate-fade-in">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[340px]">
          <Image src={d.img} alt={d.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-primary backdrop-blur">
            {d.time}
          </span>
        </div>
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary">{d.title}</h3>
          <ul className="mt-6 space-y-4">
            {d.items.map((x) => (
              <li key={x} className="flex items-start gap-3 text-foreground/85">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-health" />
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            Every plan is different. This is one example; your loved one&apos;s day is built around them.
          </p>
          {auto && visible && (
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div key={i} className="h-full bg-health/60 animate-[grow_5.5s_linear_forwards]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
