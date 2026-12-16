"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Car,
  CheckCircle,
  Clock,
  HandHeart,
  Home,
  Mail,
  MapPin,
  Phone,
  Pill,
  RotateCcw,
  Stethoscope,
  Utensils,
  Moon,
} from "lucide-react";

const EMAIL = "info@primordialhealthservices.health";

const WHO = ["My parent", "My spouse or partner", "Myself", "A loved one with a disability", "Someone recovering from surgery"];

const NEEDS = [
  { id: "personal", label: "Bathing, dressing & grooming", icon: Bath, service: "personal-care" },
  { id: "meals", label: "Meals & nutrition", icon: Utensils, service: "meal-preparation" },
  { id: "home", label: "Housekeeping & laundry", icon: Home, service: "household-support" },
  { id: "company", label: "Company & outings", icon: HandHeart, service: "companionship" },
  { id: "meds", label: "Medication reminders", icon: Pill, service: "medication-management" },
  { id: "health", label: "Health checks & vitals", icon: Stethoscope, service: "health-monitoring" },
  { id: "rides", label: "Rides to appointments", icon: Car, service: "transportation" },
  { id: "allday", label: "Round-the-clock care", icon: Moon, service: "group-home" },
] as const;

const SERVICE_NAMES: Record<string, string> = {
  "personal-care": "Personal Care",
  "meal-preparation": "Meal Preparation",
  "household-support": "Household Support",
  companionship: "Companionship",
  "medication-management": "Medication Management",
  "health-monitoring": "Health Monitoring",
  transportation: "Transportation",
  "group-home": "24/7 & Group Home Care",
};

const HOW_OFTEN = ["A few hours a week", "A few hours every day", "Most of the day", "Overnight or 24/7", "Not sure yet"];

const COUNTIES = [
  "Fairfax", "Loudoun", "Prince William", "Arlington", "Stafford", "Culpeper", "Spotsylvania",
  "Chesterfield", "Henrico", "Powhatan", "Amelia", "Dinwiddie", "Goochland",
];

const STEPS = ["Who needs care?", "What help is needed?", "How often?", "Where do they live?"];

export function CareFinder() {
  const [step, setStep] = React.useState(0);
  const [who, setWho] = React.useState<string | null>(null);
  const [needs, setNeeds] = React.useState<string[]>([]);
  const [often, setOften] = React.useState<string | null>(null);
  const [county, setCounty] = React.useState<string | null>(null);

  const done = step === STEPS.length;
  const boxRef = React.useRef<HTMLDivElement>(null);
  const first = React.useRef(true);

  // On small screens, keep the current question in view after each answer
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = boxRef.current;
    if (el && el.getBoundingClientRect().top < 80) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 96, behavior: "smooth" });
    }
  }, [step]);
  const canNext = (step === 0 && who) || (step === 1 && needs.length > 0) || (step === 2 && often) || (step === 3 && county);

  function toggleNeed(id: string) {
    setNeeds((n) => (n.includes(id) ? n.filter((x) => x !== id) : [...n, id]));
  }
  function reset() {
    setStep(0); setWho(null); setNeeds([]); setOften(null); setCounty(null);
  }

  const services: string[] = Array.from(new Set(NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.service)));
  const bundle = ["personal-care", "meal-preparation", "household-support"].filter((s) => services.includes(s)).length >= 2;
  const served = county !== null && county !== "Other";

  const summary = [
    `Care is for: ${who}`,
    `Help needed: ${NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.label).join(", ")}`,
    `How often: ${often}`,
    `County: ${county}`,
  ].join("\n");
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Care inquiry from the website")}&body=${encodeURIComponent(
    `Hello,\n\nI used the care finder on your website:\n\n${summary}\n\nPlease contact me.\n\nName:\nPhone:\n`
  )}`;

  const chip = (active: boolean) =>
    cn(
      "flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all",
      active
        ? "border-health bg-health-light text-health-dark shadow-sm"
        : "border-transparent bg-white text-foreground/80 ring-1 ring-black/5 hover:ring-health/40 hover:-translate-y-0.5"
    );

  return (
    <div ref={boxRef} data-no-reveal className="rounded-[2rem] bg-white p-5 sm:p-10 shadow-xl ring-1 ring-black/5">
      {/* Progress */}
      <div className="flex items-center gap-2" aria-hidden>
        {STEPS.map((_, i) => (
          <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-health transition-all duration-500"
              style={{ width: step > i || done ? "100%" : step === i ? "35%" : "0%" }}
            />
          </div>
        ))}
      </div>

      {!done ? (
        <div key={step} className="animate-fade-in">
          <p className="mt-6 text-sm font-semibold text-health">
            Step {step + 1} of {STEPS.length}
          </p>
          <h3 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">{STEPS[step]}</h3>
          {step === 1 && <p className="mt-1 text-sm text-muted-foreground">Choose all that apply.</p>}

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {step === 0 &&
              WHO.map((w) => (
                <button key={w} type="button" className={chip(who === w)} onClick={() => { setWho(w); setStep(1); }}>
                  {w}
                </button>
              ))}

            {step === 1 &&
              NEEDS.map((n) => (
                <button key={n.id} type="button" aria-pressed={needs.includes(n.id)} className={chip(needs.includes(n.id))} onClick={() => toggleNeed(n.id)}>
                  <span className={cn("flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl", needs.includes(n.id) ? "bg-health text-white" : "bg-health-light text-health")}>
                    <n.icon className="h-4 w-4" />
                  </span>
                  {n.label}
                  {needs.includes(n.id) && <CheckCircle className="ml-auto h-5 w-5 text-health" />}
                </button>
              ))}

            {step === 2 &&
              HOW_OFTEN.map((o) => (
                <button key={o} type="button" className={chip(often === o)} onClick={() => { setOften(o); setStep(3); }}>
                  <Clock className="h-4 w-4 text-health" />
                  {o}
                </button>
              ))}

            {step === 3 &&
              [...COUNTIES, "Other"].map((c) => (
                <button key={c} type="button" className={chip(county === c)} onClick={() => { setCounty(c); setStep(4); }}>
                  <MapPin className="h-4 w-4 text-health" />
                  {c === "Other" ? "Somewhere else" : `${c} County`}
                </button>
              ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className={cn("inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary", step === 0 && "invisible")}
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step === 1 && (
              <button
                type="button"
                disabled={!canNext}
                onClick={() => setStep(2)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-health px-6 font-semibold text-white transition-colors hover:bg-health-dark disabled:opacity-40"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div className="mt-6 flex items-start gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-health text-white">
              <CheckCircle className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary">
                {served ? "Good news, we can help." : "Let's check your area."}
              </h3>
              <p className="mt-1 text-muted-foreground">
                {served
                  ? `We serve ${county} County. Based on your answers, we recommend:`
                  : "Call us and we'll tell you right away whether we can reach you. Based on your answers, we recommend:"}
              </p>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {services.map((s) => (
              <Link
                key={s}
                href={`/services/${s}`}
                className="group flex items-center justify-between rounded-2xl bg-health-light px-5 py-4 font-semibold text-health-dark transition-colors hover:bg-health hover:text-white"
              >
                {SERVICE_NAMES[s]}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          {bundle && (
            <p className="mt-4 rounded-2xl bg-secondary/10 px-5 py-3 text-sm text-primary">
              <strong>Tip:</strong> these fit together in our <strong>Daily Living Support</strong> package, one plan and one caregiver.
            </p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href="tel:+15715757174" className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-health px-7 font-semibold text-white shadow-lg shadow-health/25 hover:bg-health-dark">
              <Phone className="h-5 w-5" /> Call (571) 575-7174
            </a>
            <a href={mailto} className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 font-semibold text-primary ring-1 ring-primary/15 hover:bg-health-light">
              <Mail className="h-5 w-5" /> Email us these answers
            </a>
            <button type="button" onClick={reset} className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap px-4 text-sm font-medium text-muted-foreground hover:text-primary">
              <RotateCcw className="h-4 w-4" /> Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
