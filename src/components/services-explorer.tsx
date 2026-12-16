"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { servicesData } from "@/lib/services";
import { ArrowRight, CheckCircle, Phone, Sparkles } from "lucide-react";

const GROUPS: { label: string; note?: string; ids: string[] }[] = [
  { label: "Daily Living Support package", note: "Bundle & save", ids: ["personal-care", "household-support", "meal-preparation"] },
  { label: "Health Management package", note: "Bundle & save", ids: ["health-monitoring", "medication-management"] },
  { label: "Standalone services", ids: ["companionship", "transportation", "group-home"] },
];

/** Pick a service on the left, see the details on the right. */
export function ServicesExplorer() {
  const [active, setActive] = React.useState("personal-care");
  const svc = servicesData[active];
  const group = GROUPS.find((g) => g.ids.includes(active));
  const Icon = svc.icon;

  return (
    <div data-no-reveal className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 lg:gap-8 items-start">
      {/* Phones and tablets: swipeable row of services */}
      <div className="lg:hidden min-w-0 -mx-4 sm:-mx-6">
        <div role="tablist" aria-label="Services" className="flex snap-x gap-2 overflow-x-auto px-4 sm:px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GROUPS.flatMap((g) => g.ids).map((id) => {
            const s = servicesData[id];
            const SIcon = s.icon;
            const on = id === active;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={(e) => { setActive(id); e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }}
                className={cn(
                  "flex flex-shrink-0 snap-center items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-colors",
                  on ? "bg-primary text-white shadow-md" : "bg-white text-primary ring-1 ring-black/10"
                )}
              >
                <SIcon className={cn("h-4 w-4", on ? "text-secondary" : "text-health")} />
                {s.title}
              </button>
            );
          })}
        </div>
        <p className="px-4 sm:px-6 text-xs text-muted-foreground">Swipe to see all services →</p>
      </div>

      {/* Desktop list */}
      <nav aria-label="Services" className="hidden lg:block space-y-6 lg:sticky lg:top-28">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="eyebrow">{g.label}</span>
              {g.note && (
                <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[0.65rem] font-semibold text-primary">
                  {g.note}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              {g.ids.map((id) => {
                const s = servicesData[id];
                const SIcon = s.icon;
                const on = id === active;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActive(id)}
                    aria-current={on}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all",
                      on ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white ring-1 ring-black/5 hover:ring-health/40 hover:translate-x-1"
                    )}
                  >
                    <span className={cn("flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl", on ? "bg-white/15 text-secondary" : "bg-health-light text-health")}>
                      <SIcon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">{s.title}</span>
                    <ArrowRight className={cn("ml-auto h-4 w-4 transition-all", on ? "opacity-100" : "opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0")} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Detail */}
      <div key={active} className="animate-fade-in overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-black/5">
        <div className="bg-brand-deep p-6 sm:p-10 text-white">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Icon className="h-7 w-7 text-secondary" />
            </span>
            {group && <span className="text-sm font-medium text-white/70">{group.label}</span>}
          </div>
          <h2 className="mt-5 font-heading text-2xl sm:text-4xl font-bold">{svc.title}</h2>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">{svc.fullDescription}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 p-6 sm:p-10">
          <div>
            <h3 className="font-heading text-lg font-semibold text-primary">What&apos;s included</h3>
            <ul className="mt-4 space-y-2.5">
              {svc.includes.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-foreground/80">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-health" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-primary">Who it&apos;s for</h3>
            <ul className="mt-4 space-y-2.5">
              {svc.forWho.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-foreground/80">
                  <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 border-t px-6 py-6 sm:px-10">
          <Link
            href={`/services/${active}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-health px-6 font-semibold text-white hover:bg-health-dark"
          >
            Full details <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+15715757174"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold text-primary ring-1 ring-primary/15 hover:bg-health-light"
          >
            <Phone className="h-4 w-4" /> Ask about {svc.title}
          </a>
        </div>
      </div>
    </div>
  );
}
