"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MessageCircle, Phone, Send, X } from "lucide-react";

/*
 * A scripted helper: quick questions with instant answers drawn from the FAQ.
 * No AI and no data leaves the page; anything it can't answer goes to a phone call.
 */

type Msg = { from: "bot" | "me"; text: string; links?: { href: string; label: string }[]; counties?: boolean };

const COUNTIES = [
  "Fairfax", "Loudoun", "Prince William", "Arlington", "Stafford", "Culpeper", "Spotsylvania",
  "Chesterfield", "Henrico", "Powhatan", "Amelia", "Dinwiddie", "Goochland",
];

const TOPICS: { q: string; keys: string[]; a: Msg }[] = [
  {
    q: "What does care cost?",
    keys: ["cost", "price", "rate", "how much", "afford", "pay"],
    a: { from: "bot", text: "Cost depends on the services and hours you need. We give you clear pricing at a free consultation before care begins, with no long-term contract.", links: [{ href: "/insurance", label: "Ways to pay" }] },
  },
  {
    q: "Do you take insurance?",
    keys: ["insurance", "medicaid", "medicare", "va", "veteran", "ltc", "long-term"],
    a: { from: "bot", text: "We accept private pay and help families claim long-term care insurance. We can guide veterans on VA benefits, and Virginia Medicaid waiver services are coming soon.", links: [{ href: "/insurance", label: "Insurance & Payment" }] },
  },
  {
    q: "Do you serve my area?",
    keys: ["area", "county", "serve", "where", "location", "near"],
    a: { from: "bot", text: "Tap your county and I'll check:", counties: true },
  },
  {
    q: "How fast can care start?",
    keys: ["fast", "soon", "start", "quick", "begin", "urgent", "today", "tomorrow"],
    a: { from: "bot", text: "In many cases care can begin within 24 to 48 hours after your free consultation. Urgent situations can sometimes be handled sooner, so call us." },
  },
  {
    q: "Are caregivers background checked?",
    keys: ["background", "check", "safe", "trust", "trained", "caregiver", "screen"],
    a: { from: "bot", text: "Yes. Every caregiver passes a background check and reference checks, and receives ongoing training and supervision.", links: [{ href: "/faq", label: "More about our caregivers" }] },
  },
  {
    q: "Are you on Instagram?",
    keys: ["instagram", "insta", "social media", "follow"],
    a: { from: "bot", text: "Yes! Follow us at @primordialhealthservices for care tips, team news and updates.", links: [{ href: "https://www.instagram.com/primordialhealthservices/", label: "Open Instagram" }] },
  },
  {
    q: "I'd like to work for you",
    keys: ["job", "work", "career", "hire", "hiring", "apply", "position", "cna", "pca"],
    a: { from: "bot", text: "Wonderful! We hire caregivers, PCAs, CNAs and nurses across Virginia.", links: [{ href: "/careers#apply", label: "Apply on our Careers page" }] },
  },
];

const GREETING: Msg = { from: "bot", text: "Hi! I'm here to help. Pick a question below, or type your own." };

export function HelpAssistant() {
  const [open, setOpen] = React.useState(false);
  const [msgs, setMsgs] = React.useState<Msg[]>([GREETING]);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [nudge, setNudge] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Closed panel: not reachable by keyboard or screen readers
  React.useEffect(() => {
    panelRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing, open]);

  // A small "Need help?" bubble appears once after a little while
  React.useEffect(() => {
    if (sessionStorage.getItem("pa-nudged")) return;
    const t = setTimeout(() => { setNudge(true); sessionStorage.setItem("pa-nudged", "1"); }, 12000);
    return () => clearTimeout(t);
  }, []);

  function reply(me: string, bot: Msg) {
    setMsgs((m) => [...m, { from: "me", text: me }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, bot]);
    }, 650);
  }

  function ask(text: string) {
    const t = text.toLowerCase();
    const county = COUNTIES.find((c) => t.includes(c.toLowerCase()));
    if (county) return reply(text, countyAnswer(county));
    const hit = TOPICS.find((topic) => topic.keys.some((k) => t.includes(k)));
    reply(
      text,
      hit?.a ?? {
        from: "bot",
        text: "Good question! The quickest way to get the right answer is a short call. We're happy to help.",
      }
    );
  }

  function countyAnswer(c: string): Msg {
    return { from: "bot", text: `Yes, we serve ${c} County. Would you like to talk about care?`, links: [{ href: "/contact", label: "Send us a message" }] };
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    ask(input.trim());
    setInput("");
  }

  return (
    <div className="help-assistant fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Panel */}
      <div
        role="dialog"
        aria-label="Help assistant"
        aria-hidden={!open}
        ref={panelRef}
        className={cn(
          "w-[min(92vw,380px)] origin-bottom-right overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10 transition-all duration-300",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0 h-0"
        )}
      >
        <div className="flex items-center gap-3 bg-brand-deep px-5 py-4 text-white">
          <Image src="/logo-badge.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-white" />
          <div className="leading-tight">
            <p className="font-heading font-semibold">Primordial Help</p>
            <p className="flex items-center gap-1.5 text-xs text-white/75">
              <span className="h-2 w-2 rounded-full bg-success" /> Instant answers
            </p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close help" className="ml-auto rounded-full p-1.5 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[min(48svh,420px)] space-y-3 overflow-y-auto bg-background px-4 py-4">
          {msgs.map((m, i) => (
            <div key={i} className={cn("flex animate-fade-in", m.from === "me" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.from === "me" ? "rounded-br-md bg-health text-white" : "rounded-bl-md bg-white text-foreground shadow-sm ring-1 ring-black/5"
                )}
              >
                {m.text}
                {m.links && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) =>
                      l.href.startsWith("http") ? (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-health-light px-3 py-2 text-xs font-semibold text-health-dark hover:bg-health hover:text-white">
                          {l.label} ↗
                        </a>
                      ) : (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full bg-health-light px-3 py-2 text-xs font-semibold text-health-dark hover:bg-health hover:text-white">
                          {l.label} →
                        </Link>
                      )
                    )}
                  </div>
                )}
                {m.counties && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {COUNTIES.map((c) => (
                      <button key={c} type="button" onClick={() => reply(c, countyAnswer(c))} className="rounded-full bg-health-light px-3 py-2 text-xs font-medium text-health-dark hover:bg-health hover:text-white">
                        {c}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => reply("Somewhere else", { from: "bot", text: "Give us a quick call and we'll tell you right away whether we can reach you." })}
                      className="rounded-full px-3 py-2 text-xs font-medium text-muted-foreground ring-1 ring-black/10 hover:bg-muted"
                    >
                      Somewhere else
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex">
              <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-black/5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-health/60" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t bg-white px-4 pt-3">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {TOPICS.map((t) => (
              <button key={t.q} type="button" onClick={() => reply(t.q, t.a)} className="flex-shrink-0 rounded-full bg-muted px-3.5 py-2 text-xs font-medium text-primary hover:bg-health-light">
                {t.q}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 pb-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              aria-label="Type a question"
              className="h-11 flex-1 rounded-full border bg-background px-4 text-sm outline-none focus:border-health"
            />
            <button type="submit" aria-label="Send" className="flex h-11 w-11 items-center justify-center rounded-full bg-health text-white hover:bg-health-dark">
              <Send className="h-4 w-4" />
            </button>
          </form>
          <a href="tel:+15715757174" className="mb-3 flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-700">
            <Phone className="h-4 w-4" /> Call (571) 575-7174
          </a>
        </div>
      </div>

      {/* Launcher */}
      <div className="flex items-center gap-3">
        {nudge && !open && (
          <button type="button" onClick={() => { setOpen(true); setNudge(false); }} className="animate-fade-in rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-sm font-medium text-primary shadow-lg ring-1 ring-black/5">
            Need help? Ask me anything 👋
          </button>
        )}
        <button
          type="button"
          onClick={() => { setOpen((o) => !o); setNudge(false); }}
          aria-label={open ? "Close help" : "Open help"}
          aria-expanded={open}
          className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-health text-white shadow-xl shadow-health/30 ring-[3px] sm:ring-4 ring-white transition-transform hover:scale-105"
        >
          {!open && <span className="absolute inset-0 hidden sm:block animate-ping rounded-full bg-health/40 [animation-duration:2.5s]" />}
          {open ? <X className="relative h-6 w-6" /> : <MessageCircle className="relative h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
