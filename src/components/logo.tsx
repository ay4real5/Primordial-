import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Show bold "Primordial Health Services" lettering beside the badge. */
  showWordmark?: boolean;
}

/** The round Primordial badge (public/logo-badge.png, 320px, sharpened). */
export function Logo({ size = "md", className, showWordmark = true }: LogoProps) {
  const badge = size === "sm" ? 64 : size === "lg" ? 120 : 88;
  const name = size === "sm" ? "text-[1.35rem]" : size === "lg" ? "text-3xl" : "text-2xl";
  const sub = size === "sm" ? "text-[0.62rem]" : size === "lg" ? "text-sm" : "text-xs";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/logo-badge.png"
        alt={showWordmark ? "" : "Primordial Health Services logo"}
        width={320}
        height={320}
        priority
        style={{ width: badge, height: badge }}
        className="shrink-0 rounded-full"
      />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-heading font-extrabold tracking-tight text-primary", name)}>
            Primordial
          </span>
          <span className={cn("mt-1 font-sans font-bold uppercase tracking-[0.18em] text-health", sub)}>
            Health Services
          </span>
        </div>
      )}
    </div>
  );
}
