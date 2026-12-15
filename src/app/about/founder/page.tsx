import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, GraduationCap, Phone, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Meet Our Founder | Caleb O. Hart",
  description:
    "A message from Caleb O. Hart, Founder & Chief Executive Officer of Primordial Health Services, on compassionate, people-first home care.",
};

/* Drop the founder's portrait at public/images/founder.jpg and it appears automatically. */
const PHOTO = "/images/founder.jpg";
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));

const education = [
  "Bachelor of Healthcare Management",
  "Master of Science in Information Technology, concentration in Healthcare Informatics & Data Analytics",
];

const values = ["Integrity", "Consistency", "Professionalism", "People-first care"];

export default function FounderPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/75 hover:text-white mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            About us
          </Link>

          <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-10 lg:gap-16 items-center">
            {/* Portrait */}
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-secondary/40 to-transparent blur-xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15 bg-primary-700">
                {hasPhoto ? (
                  <Image
                    src={PHOTO}
                    alt="Caleb O. Hart, Founder and CEO of Primordial Health Services"
                    fill
                    priority
                    sizes="(min-width: 1024px) 420px, 90vw"
                    className="object-cover"
                    style={{ objectPosition: "50% 25%" }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-heading text-8xl font-bold text-white/20">CH</span>
                  </div>
                )}
              </div>
            </div>

            {/* Intro */}
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                Meet our founder
              </span>
              <h1 className="mt-3 font-heading text-4xl sm:text-6xl font-bold leading-[1.05]">
                Caleb O. Hart
              </h1>
              <p className="mt-3 text-lg font-medium text-white/80">
                Founder &amp; Chief Executive Officer
              </p>
              <blockquote className="mt-8 border-l-4 border-secondary pl-6 font-heading text-xl sm:text-2xl leading-snug text-white/95">
                &ldquo;Everyone deserves to receive compassionate, respectful, and dependable care while
                maintaining their dignity, independence, and quality of life.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Letter */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
            <article className="max-w-2xl space-y-6 text-lg leading-relaxed text-foreground/85">
              <span className="eyebrow">A message from our founder</span>
              <p className="!mt-4 font-heading text-2xl sm:text-3xl font-semibold leading-snug text-primary">
                At Primordial Health Services, my vision is rooted in a simple but powerful belief:
                everyone deserves to receive compassionate, respectful, and dependable care while
                maintaining their dignity, independence, and quality of life.
              </p>
              <p>
                As the Founder and Chief Executive Officer, I bring a background in Healthcare
                Management, Healthcare Informatics, Data Analytics, and healthcare operations. My
                educational foundation includes a Bachelor of Healthcare Management and a Master of
                Science in Information Technology, with a concentration in Healthcare Informatics and
                Data Analytics.
              </p>
              <p>
                Throughout my professional journey, I have developed experience in healthcare
                administration, operational management, service coordination, and organizational
                improvement. These experiences have strengthened my understanding of the importance of
                dependable care, effective communication, accountability, and the systems that support
                quality service delivery.
              </p>
              <p>
                I founded Primordial Health Services with the goal of creating an organization where
                care goes beyond completing daily tasks. I believe that meaningful care is built on
                genuine human connection, patience, trust, and an understanding of each
                individual&apos;s unique needs.
              </p>
              <p>
                My commitment is to help individuals remain comfortable and supported in their homes
                while providing families with confidence that their loved ones are treated with
                compassion and respect. Through services such as personal care, companionship, and
                assistance with everyday activities, we strive to make a meaningful difference in the
                lives of those we serve.
              </p>
              <p>
                As we continue to grow, my vision is to build Primordial Health Services into an
                organization recognized for its integrity, consistency, professionalism, and
                people-first approach to care.
              </p>

              <div className="!mt-10 relative rounded-3xl bg-health-light p-8 sm:p-10">
                <Quote className="absolute -top-4 left-8 h-9 w-9 rounded-full bg-health p-2 text-white" />
                <p className="font-heading text-xl sm:text-2xl font-semibold leading-snug text-primary">
                  At Primordial Health Services, care is more than a service. It is a responsibility, a
                  commitment, and a promise to make a difference—one person, one family, and one day at
                  a time.
                </p>
                <p className="mt-6 font-heading text-lg font-semibold text-health-dark">Caleb O. Hart</p>
                <p className="text-sm text-muted-foreground">Founder &amp; Chief Executive Officer</p>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 self-start">
              <div className="rounded-3xl border bg-white p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-health-light text-health">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-lg font-semibold text-primary">Education</h2>
                </div>
                <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
                  {education.map((e) => (
                    <li key={e} className="border-l-2 border-health/30 pl-4">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border bg-white p-7 shadow-sm">
                <h2 className="font-heading text-lg font-semibold text-primary">What we stand for</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {values.map((v) => (
                    <span key={v} className="rounded-full bg-health-light px-3 py-1.5 text-sm font-medium text-health-dark">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-health p-7 text-white shadow-xl">
                <h2 className="font-heading text-lg font-semibold">Talk to our team</h2>
                <p className="mt-2 text-sm text-white/85">Free consultation, no obligation.</p>
                <a href="tel:+15715757174" className="mt-5 block">
                  <Button className="w-full h-12 rounded-full bg-white text-primary hover:bg-health-light">
                    <Phone />
                    (571) 575-7174
                  </Button>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="pb-20 sm:pb-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[2rem] bg-brand-deep px-8 py-10 sm:px-12 text-white">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center sm:text-left">
              See how we can help your family
            </h2>
            <Link href="/services">
              <Button size="lg" className="h-14 px-7 rounded-full bg-white text-primary hover:bg-health-light text-base">
                Explore our services
                <ArrowRight className="!size-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
