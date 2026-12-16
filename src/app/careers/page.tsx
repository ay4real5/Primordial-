import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ApplicationForm } from "@/components/application-form";
import {
  Heart,
  CalendarClock,
  GraduationCap,
  Users,
  MapPin,
  HandHeart,
  Stethoscope,
  ClipboardList,
  CheckCircle,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Careers | Join Our Caregiving Team",
  description:
    "Join Primordial Health Services. We're hiring caregivers, PCAs, CNAs and nurses across Northern and Central Virginia. Flexible schedules and meaningful work.",
};

const perks = [
  { icon: CalendarClock, title: "Flexible schedules", desc: "Weekdays, evenings, overnights, weekends or live-in. Choose what fits your life." },
  { icon: MapPin, title: "Work close to home", desc: "We match you with clients near you across 13 Virginia counties." },
  { icon: GraduationCap, title: "Training and growth", desc: "Ongoing training so you keep building your skills and your career." },
  { icon: Users, title: "A team behind you", desc: "Supportive coordinators you can reach whenever you need help." },
  { icon: Heart, title: "Work that matters", desc: "Help people stay safe, comfortable and independent in their own homes." },
  { icon: HandHeart, title: "Respect and fair treatment", desc: "We value our caregivers, because great care starts with them." },
];

const roles = [
  {
    icon: HandHeart,
    title: "Personal Care Aide (PCA)",
    desc: "Help clients with bathing, dressing, grooming, meals, light housekeeping and getting around safely.",
  },
  {
    icon: Stethoscope,
    title: "Certified Nursing Assistant (CNA)",
    desc: "Give hands-on personal care, monitor vital signs and report changes to the care team.",
  },
  {
    icon: Heart,
    title: "Companion Caregiver",
    desc: "Offer friendship, conversation, activities, errands and outings that brighten each day.",
  },
  {
    icon: ClipboardList,
    title: "Nurses (LPN / RN)",
    desc: "Supervise care, carry out client assessments and support our caregivers in the field.",
  },
];

const requirements = [
  "18 years or older",
  "Able to pass a criminal background check",
  "Legally allowed to work in the United States",
  "Caring, patient and reliable",
  "PCA, CNA or nursing credentials for those roles",
  "CPR / First Aid certification is a plus",
  "Valid driver's license and car is a plus",
];

const steps = [
  { title: "Apply", desc: "Send the form below with your resume. It takes about 5 minutes." },
  { title: "Interview", desc: "We call you for a friendly conversation about your experience." },
  { title: "Checks", desc: "We verify references, credentials and your background check." },
  { title: "Start caring", desc: "Orientation, then we match you with clients near you." },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Careers"
        title="Make a difference, one home at a time"
        description="Join a caring team that helps families across Northern and Central Virginia. We're looking for kind, dependable people."
        image="/images/careers-hero.jpg"
        imageAlt="Caregiver chatting with older adults"
        imagePosition="75% 30%"
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href="#apply"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-7 font-semibold text-primary transition-colors hover:bg-health-light"
          >
            Apply now
          </a>
          <a
            href="#roles"
            className="inline-flex h-14 items-center justify-center rounded-full px-7 font-semibold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
          >
            See open roles
          </a>
        </div>
      </PageHero>

      {/* Why work with us */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">Why work with us</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
              Caring for our caregivers
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Our clients get great care when our team feels supported. Here&apos;s what you can expect.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p) => (
              <div key={p.title} data-tilt className="rounded-3xl border bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-health-light text-health">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-primary">{p.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="py-20 sm:py-28 bg-gradient-hero scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
            <div>
              <span className="eyebrow">Roles we hire for</span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
                Find your place on our team
              </h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                We hire throughout the year. Don&apos;t see the exact role you want? Apply anyway and tell
                us what you&apos;re looking for.
              </p>

              <div className="mt-8 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
                <h3 className="font-heading text-lg font-semibold text-primary">What we look for</h3>
                <ul className="mt-4 space-y-3">
                  {requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-foreground/80">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-health" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 content-start">
              {roles.map((r) => (
                <div key={r.title} data-tilt className="flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-health text-white">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-primary">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  <a href="#apply" className="mt-5 text-sm font-semibold text-health hover:underline">
                    Apply for this role →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hiring steps */}
      <section className="py-20 sm:py-24 bg-brand-deep text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">How hiring works</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold">Four simple steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary-900">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/75 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="py-20 sm:py-28 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-12 items-start">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Apply</span>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary">Start your application</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Fill in the form and your email app will open so you can attach your resume. We review
                every application and reply within a few business days.
              </p>
              <div className="mt-8 rounded-3xl bg-health p-7 text-white">
                <p className="font-heading text-lg font-semibold">Prefer to talk first?</p>
                <p className="mt-1 text-sm text-white/85">Call us and ask about joining the team.</p>
                <a
                  href="tel:+15715757174"
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-primary hover:bg-health-light"
                >
                  <Phone className="h-5 w-5" />
                  (571) 575-7174
                </a>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Primordial Health Services is an equal opportunity employer. We welcome applicants of
                every background.
              </p>
            </div>

            <div className="rounded-3xl border bg-white p-6 sm:p-10 shadow-sm">
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
