import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CareFinder } from "@/components/care-finder";
import { CountUp } from "@/components/count-up";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { DayOfCare } from "@/components/day-of-care";
import { InstagramSection } from "@/components/instagram";
import {
  Heart,
  ArrowRight,
  Phone,
  CheckCircle,
  Clock,
  ShieldCheck,
  Users,
  Stethoscope,
  Home,
  Car,
  HandHeart,
  MapPin,
  Accessibility,
  Bandage,
  BadgeCheck,
  ChevronDown,
  MessageCircle,
  ClipboardList,
  CalendarCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Primordial Health Services | Compassionate Home Health Care" },
  description:
    "Compassionate in-home care across Northern and Central Virginia: personal care, companionship, health support and transportation. Call (571) 575-7174 for a free consultation.",
};

const counties = [
  "Fairfax",
  "Loudoun",
  "Prince William",
  "Arlington",
  "Stafford",
  "Culpeper",
  "Spotsylvania",
  "Chesterfield",
  "Henrico",
  "Powhatan",
  "Amelia",
  "Dinwiddie",
  "Goochland",
];

const whoWeHelp = [
  { icon: Heart, title: "Seniors", desc: "Staying safe and independent at home" },
  { icon: Accessibility, title: "People with disabilities", desc: "Support with everyday living" },
  { icon: Bandage, title: "Recovering from surgery", desc: "A steady hand while you heal" },
  { icon: Users, title: "Family caregivers", desc: "Respite when you need a break" },
];

const services = [
  {
    icon: Home,
    title: "Daily Living Support",
    description: "Personal care, light housekeeping and meal preparation, bundled into one simple plan.",
    img: "/images/daily-living.jpg",
    alt: "Caregiver helping two older adults with an activity at the table",
    href: "/services/personal-care",
  },
  {
    icon: HandHeart,
    title: "Companionship",
    description: "Conversation, hobbies, outings and real friendship to keep loneliness away.",
    img: "/images/companionship.jpg",
    alt: "Caregiver and an older woman laughing together",
    href: "/services/companionship",
  },
  {
    icon: Stethoscope,
    title: "Health Management",
    description: "Medication reminders, vital-sign checks and contact with your care team.",
    img: "/images/medication.jpg",
    alt: "Caregiver handing an older adult their daily medication",
    href: "/services/health-monitoring",
  },
  {
    icon: Car,
    title: "Transportation",
    description: "Safe, door-to-door rides to appointments, errands and family events.",
    img: "/images/transportation.jpg",
    alt: "Smiling older man riding in a car",
    href: "/services/transportation",
  },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Free consultation",
    description: "Call (571) 575-7174 and tell us what your family needs. No cost, no obligation.",
  },
  {
    icon: ClipboardList,
    title: "Your care plan",
    description: "We build a plan around your loved one's routine, health and preferences.",
  },
  {
    icon: CalendarCheck,
    title: "Care begins",
    description: "A matched, background-checked caregiver starts visiting, often within 24 to 48 hours.",
  },
];

const promises = [
  {
    icon: BadgeCheck,
    title: "Carefully screened caregivers",
    description: "Every caregiver passes a background check and reference checks, and keeps training on the job.",
  },
  {
    icon: Heart,
    title: "The same familiar face",
    description: "We keep the same caregiver with your loved one whenever we can, so trust can grow.",
  },
  {
    icon: Phone,
    title: "A real person answers",
    description: "Call us any time. Families hear from us regularly, and plans change as needs change.",
  },
];

const faqs = [
  {
    question: "What areas do you serve?",
    answer:
      "We serve families across Northern and Central Virginia, including Fairfax, Loudoun, Prince William, Arlington, Stafford, Culpeper, Spotsylvania, Chesterfield, Henrico, Powhatan, Amelia, Dinwiddie and Goochland counties. Call us to confirm your address.",
  },
  {
    question: "Are your caregivers background checked?",
    answer:
      "Yes. All caregivers go through a full background check and reference checks, and they receive ongoing training.",
  },
  {
    question: "Can I customize my care plan?",
    answer:
      "Absolutely. Every plan is built around your loved one's needs, schedule and preferences, and it can change at any time.",
  },
  {
    question: "How do I pay for care?",
    answer:
      "We accept private pay and help families claim long-term care insurance. We can also guide veterans on VA benefits.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-hidden bg-gradient-health">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
            {/* Copy */}
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-health shadow-sm ring-1 ring-health/15">
                <MapPin className="h-4 w-4" />
                Home care across Northern &amp; Central Virginia
              </span>
              <h1 className="mt-6 font-heading text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] font-bold text-primary text-balance">
                Care that feels like <span className="text-health">family</span>, right at home.
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Kind, trained caregivers who help your loved ones stay safe, comfortable and
                independent in the home they love.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="tel:+15715757174" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="health"
                    className="w-full sm:w-auto h-14 px-7 text-base rounded-full shadow-lg shadow-health/25"
                  >
                    <Phone className="!size-5" />
                    Call (571) 575-7174
                  </Button>
                </a>
                <a href="#care-finder" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto h-14 px-7 text-base rounded-full bg-white border-primary/15 text-primary hover:bg-health-light"
                  >
                    Find the right care
                    <ArrowRight className="!size-5" />
                  </Button>
                </a>
              </div>

              <ul className="mt-10 grid sm:grid-cols-3 gap-4 text-sm">
                {[
                  { icon: ShieldCheck, label: "Background-checked caregivers" },
                  { icon: Clock, label: "Care available 24/7" },
                  { icon: MapPin, label: "13 Virginia counties" },
                ].map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5 font-medium text-primary">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white text-health shadow-sm ring-1 ring-health/10">
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div
                aria-hidden
                className="absolute -top-6 -right-6 h-40 w-40 rounded-full bg-secondary/25 blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-health/15 blur-2xl"
              />
              <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/20 ring-1 ring-black/5">
                <HeroSlideshow />
              </div>

              {/* Floating cards */}
              <div className="float-soft absolute -bottom-6 left-4 sm:-left-6 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-xl ring-1 ring-black/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-health text-white">
                  <Heart className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading font-semibold text-primary leading-tight">Free in-home consultation</p>
                  <p className="text-xs text-muted-foreground">No obligation, no long-term contract</p>
                </div>
              </div>
              <div className="float-soft-delay hidden sm:flex absolute top-6 -right-4 lg:-right-6 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-lg ring-1 ring-black/5">
                <CheckCircle className="h-4 w-4 text-health" />
                <span className="text-sm font-medium text-primary">Care plans built around you</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Who we help ───────────────── */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-black/5">
                <Image
                  src="/images/caregiver-home.jpg"
                  alt="Caregiver sitting with an older man at home, both smiling"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-6 right-4 sm:right-8 max-w-[16rem] rounded-2xl bg-primary p-5 text-white shadow-xl">
                <p className="font-heading text-3xl font-bold"><CountUp to={13} /></p>
                <p className="text-sm text-white/80">counties served across Northern &amp; Central Virginia</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="eyebrow">Who we help</span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
                Support for every stage of life
              </h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Whether it&apos;s a few hours a week or round-the-clock care, we shape our help around
                the person, not the other way round.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {whoWeHelp.map((item) => (
                  <div
                    key={item.title}
                    data-tilt
                    className="flex items-start gap-4 rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-health-light text-health">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-primary">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Care finder ───────────────── */}
      <section id="care-finder" className="py-20 sm:py-28 bg-brand-deep scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-14 items-center">
            <div className="text-white">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                Care finder
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-balance">
                Find the right care in under a minute
              </h2>
              <p className="mt-5 text-lg text-white/75 leading-relaxed">
                Answer four quick questions and we&apos;ll suggest the services that fit. No sign-up, no
                obligation.
              </p>
              <ul className="mt-8 space-y-3 text-white/85">
                {["Personal recommendations", "Check if we serve your county", "Send your answers to us in one tap"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <CareFinder />
          </div>
        </div>
      </section>

      {/* ───────────────── Services ───────────────── */}
      <section className="py-20 sm:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="eyebrow">Our services</span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
                Everything your loved one needs at home
              </h2>
            </div>
            <Link href="/services" className="hidden md:block">
              <Button variant="outline" className="rounded-full h-12 px-6 bg-white text-primary border-primary/15 hover:bg-health-light">
                View all services
                <ArrowRight />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                data-tilt
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="-mt-12 mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-health text-white shadow-lg ring-4 ring-white relative">
                    <service.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-primary">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-health">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link href="/services">
              <Button variant="health" size="lg" className="rounded-full">
                View all services
                <ArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────────── How it works ───────────────── */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary">
              Getting started is simple
            </h2>
          </div>

          <div className="relative grid md:grid-cols-3 gap-8 md:gap-6">
            <div aria-hidden className="hidden md:block absolute top-10 left-[16.6%] right-[16.6%] border-t-2 border-dashed border-health/25" />
            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center px-4">
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5">
                  <step.icon className="h-8 w-8 text-health" />
                  <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── A day of care ───────────────── */}
      <section className="py-20 sm:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">A day of care</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
              What a day with us can look like
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">Tap a time of day to see how our caregivers help.</p>
          </div>
          <DayOfCare />
        </div>
      </section>

      {/* ───────────────── Our promise ───────────────── */}
      <section className="relative overflow-hidden bg-brand-deep py-20 sm:py-28 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                Our promise to families
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-balance">
                Peace of mind, every single visit
              </h2>
              <p className="mt-5 text-lg text-white/75 leading-relaxed">
                Letting someone into your home is a big step. Here is what you can count on from us.
              </p>
              <div className="mt-8 relative aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-white/10">
                <Image
                  src="/images/about-caregiver.jpg"
                  alt="Caregiver in scrubs chatting warmly with an older woman"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid gap-5">
              {promises.map((p) => (
                <div
                  key={p.title}
                  className="flex gap-5 rounded-3xl bg-white/[0.06] p-6 sm:p-7 ring-1 ring-white/10 backdrop-blur-sm"
                >
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-secondary/20 text-secondary">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-white/75 leading-relaxed">{p.description}</p>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-white/80">
                {["Fully insured", "No long-term contracts", "Plans reviewed regularly"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Instagram ───────────────── */}
      <InstagramSection />

      {/* ───────────────── FAQ ───────────────── */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12">
            <div>
              <span className="eyebrow">Questions</span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary">
                Common questions
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Can&apos;t find your answer? Call us at{" "}
                <a href="tel:+15715757174" className="font-semibold text-health hover:underline">
                  (571) 575-7174
                </a>
                .
              </p>
              <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-health hover:gap-2.5 transition-all">
                See all FAQs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={faq.question}
                  open={i === 0}
                  className="group rounded-2xl border bg-white px-6 py-5 open:shadow-md transition-shadow"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-primary [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 flex-shrink-0 text-health transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Closing CTA ───────────────── */}
      <section className="pb-20 sm:pb-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-deep px-6 py-14 sm:px-14 sm:py-16 text-white">
            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <h2 className="font-heading text-3xl sm:text-5xl font-bold text-balance">
                  Let&apos;s talk about your loved one
                </h2>
                <p className="mt-4 text-lg text-white/75 max-w-xl">
                  A free, friendly conversation is the first step. We&apos;ll listen, answer your
                  questions and suggest the right kind of care.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a href="tel:+15715757174" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto h-14 px-7 text-base rounded-full bg-white text-primary hover:bg-health-light">
                      <Phone className="!size-5" />
                      Call (571) 575-7174
                    </Button>
                  </a>
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto h-14 px-7 text-base rounded-full bg-transparent text-white ring-1 ring-white/40 hover:bg-white/10">
                      Send a message
                      <ArrowRight className="!size-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
                  <MapPin className="h-4 w-4" /> Counties we serve
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {counties.map((c) => (
                    <span key={c} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/90 ring-1 ring-white/10">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
