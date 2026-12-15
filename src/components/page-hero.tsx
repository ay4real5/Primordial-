import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the photo, e.g. "70% 30%" */
  imagePosition?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Photo banner used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "center",
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-primary-900", className)}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 hero-overlay" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl text-white">
          {eyebrow && (
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-secondary mb-4">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg sm:text-xl text-white/85 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
