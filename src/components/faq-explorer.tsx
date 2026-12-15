"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronDown, Search, X } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}
export interface FaqSection {
  category: string;
  questions: FaqItem[];
}

/** Searchable, filterable FAQ with expanding answers. */
export function FaqExplorer({ sections }: { sections: FaqSection[] }) {
  const [query, setQuery] = React.useState("");
  const [topic, setTopic] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState<string | null>(sections[0]?.questions[0]?.q ?? null);

  const q = query.trim().toLowerCase();
  const filtered = sections
    .filter((s) => !topic || s.category === topic)
    .map((s) => ({
      ...s,
      questions: s.questions.filter((f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)),
    }))
    .filter((s) => s.questions.length > 0);
  const count = filtered.reduce((n, s) => n + s.questions.length, 0);

  return (
    <div data-no-reveal className="max-w-4xl mx-auto">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions, e.g. cost, caregivers, insurance"
          aria-label="Search frequently asked questions"
          className="h-14 w-full rounded-full border bg-white pl-14 pr-12 text-base shadow-sm outline-none transition-shadow focus:border-health focus:shadow-md focus:ring-4 focus:ring-health/10"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Topics */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[null, ...sections.map((s) => s.category)].map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            onClick={() => setTopic(c)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              topic === c ? "bg-health text-white shadow-sm" : "bg-white text-foreground/70 ring-1 ring-black/5 hover:bg-health-light hover:text-health-dark"
            )}
          >
            {c ?? "All topics"}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {count} {count === 1 ? "question" : "questions"}
        {q && <> matching &ldquo;{query}&rdquo;</>}
      </p>

      {/* List */}
      <div className="mt-4 space-y-10">
        {filtered.map((section) => (
          <div key={section.category}>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">{section.category}</h2>
            <div className="space-y-3">
              {section.questions.map((f) => {
                const isOpen = open === f.q || (q.length > 1 && count <= 3);
                return (
                  <div key={f.q} className={cn("rounded-2xl border bg-white transition-shadow", isOpen && "shadow-md border-health/30")}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : f.q)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-lg font-semibold text-primary"
                    >
                      {f.q}
                      <ChevronDown className={cn("h-5 w-5 flex-shrink-0 text-health transition-transform duration-300", isOpen && "rotate-180")} />
                    </button>
                    <div className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 -mt-1">
                          <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                          {f.link && (
                            <Link href={f.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-health hover:underline">
                              {f.link.label}
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {count === 0 && (
          <div className="rounded-3xl border border-dashed bg-white p-10 text-center">
            <p className="font-heading text-xl font-semibold text-primary">No answer found for that.</p>
            <p className="mt-2 text-muted-foreground">
              Call us at{" "}
              <a href="tel:+15715757174" className="font-semibold text-health hover:underline">(571) 575-7174</a>{" "}
              and we&apos;ll answer it personally.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
