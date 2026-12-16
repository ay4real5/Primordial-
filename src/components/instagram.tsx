import Image from "next/image";
import { cn } from "@/lib/utils";
import { CheckCircle, Heart, MessageCircle } from "lucide-react";

export const INSTAGRAM_URL = "https://www.instagram.com/primordialhealthservices/";
export const INSTAGRAM_HANDLE = "@primordialhealthservices";

/** Instagram glyph (the icon set has no brand logos). */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const IG_GRADIENT = "bg-[linear-gradient(45deg,#f9ce34,#ee2a7b_45%,#6228d7)]";

export function InstagramButton({ className, label = "Follow us on Instagram" }: { className?: string; label?: string }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 font-semibold text-white shadow-lg shadow-[#ee2a7b]/25 transition-transform hover:scale-[1.03]",
        IG_GRADIENT,
        className
      )}
    >
      <InstagramIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

const TILES = [
  { src: "/images/companionship.jpg", alt: "Caregiver and client laughing together" },
  { src: "/images/caregiver-walker.jpg", alt: "Caregiver helping with a walker" },
  { src: "/images/daily-living.jpg", alt: "Caregiver helping at the table" },
  { src: "/images/about-activity.jpg", alt: "Knitting activity" },
  { src: "/images/hero-caregiver.jpg", alt: "Caregiver smiling with a client" },
  { src: "/images/about-caregiver.jpg", alt: "Caregiver chatting with a client" },
];

/** Home-page section: phone-style preview of the profile, follow button and a QR code for desktop visitors. */
export function InstagramSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-background">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-[#ee2a7b]/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-secondary/15 blur-3xl" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Copy */}
          <div>
            <span className="eyebrow">Follow our story</span>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold text-primary text-balance">
              See life at Primordial on Instagram
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Join our community for everyday moments, helpful tips for families, and news from our team.
            </p>
            <ul className="mt-7 space-y-3">
              {["Care tips for families and caregivers", "Meet the people behind the care", "Updates, events and job openings"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-foreground/85">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-health" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-6">
              <InstagramButton className="w-full sm:w-auto" />
              {/* QR only where a second device makes sense */}
              <div className="hidden md:flex items-center gap-4">
                <div className="rounded-2xl bg-white p-2.5 shadow-md ring-1 ring-black/5">
                  <Image src="/images/instagram-qr.svg" alt="QR code for our Instagram page" width={92} height={92} unoptimized />
                </div>
                <p className="max-w-[9rem] text-sm text-muted-foreground leading-snug">
                  On a computer? <strong className="text-primary">Scan with your phone</strong> to follow.
                </p>
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${INSTAGRAM_HANDLE} on Instagram`}
            className="group relative mx-auto block w-full max-w-[360px]"
          >
            <div className="rounded-[3rem] bg-primary-900 p-3 shadow-2xl shadow-primary/30 ring-1 ring-black/10 transition-transform duration-500 group-hover:-translate-y-2 lg:rotate-2 lg:group-hover:rotate-0">
              <div className="overflow-hidden rounded-[2.4rem] bg-white">
                {/* status bar notch */}
                <div className="flex justify-center pt-2.5">
                  <span className="h-5 w-24 rounded-full bg-primary-900" />
                </div>
                {/* profile header */}
                <div className="px-5 pt-4 pb-3">
                  <div className="flex items-center gap-4">
                    <span className={cn("rounded-full p-[3px]", IG_GRADIENT)}>
                      <span className="block rounded-full bg-white p-[2px]">
                        <Image src="/logo-badge.png" alt="" width={72} height={72} className="h-16 w-16 rounded-full" />
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">primordialhealthservices</p>
                      <p className="text-xs text-muted-foreground">Home health care · Virginia</p>
                      <span className="mt-2 inline-flex rounded-lg bg-[#0095f6] px-5 py-1.5 text-xs font-semibold text-white">Follow</span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-foreground/80">
                    Care that feels like family, right at home 💙 Northern &amp; Central Virginia · (571) 575-7174
                  </p>
                </div>
                {/* grid */}
                <div className="grid grid-cols-3 gap-0.5 border-t">
                  {TILES.map((t) => (
                    <div key={t.src} className="relative aspect-square overflow-hidden">
                      <Image src={t.src} alt={t.alt} fill sizes="120px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-around border-t py-3 text-foreground/70">
                  <Heart className="h-5 w-5" />
                  <InstagramIcon className="h-5 w-5" />
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>
            </div>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-lg ring-1 ring-black/5">
              Tap to open Instagram ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
