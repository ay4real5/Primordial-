import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  /** true: symbol + "Primordial Health Services" lettering. false: the full round badge. */
  showWordmark?: boolean;
}

export function Logo({ size = "md", className, showWordmark = true }: LogoProps) {
  if (!showWordmark) {
    const badge = size === "sm" ? 64 : size === "lg" ? 112 : 88;
    return (
      <Image
        src="/logo-badge.png"
        alt="Primordial Health Services logo"
        width={256}
        height={256}
        style={{ width: badge, height: badge }}
        className={cn("shrink-0 rounded-full", className)}
      />
    );
  }

  // Symbol is 164 x 240
  const h = size === "sm" ? 50 : size === "lg" ? 72 : 60;
  const w = Math.round(h * (164 / 240));
  const name = size === "sm" ? "text-[1.35rem]" : size === "lg" ? "text-3xl" : "text-2xl";
  const sub = size === "sm" ? "text-[0.62rem]" : size === "lg" ? "text-sm" : "text-xs";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo-emblem.png"
        alt=""
        width={164}
        height={240}
        priority
        style={{ width: w, height: h }}
        className="shrink-0"
      />
      <div className="flex flex-col leading-none">
        <span className={cn("font-heading font-extrabold tracking-tight text-primary", name)}>
          Primordial
        </span>
        <span className={cn("mt-1 font-sans font-bold uppercase tracking-[0.18em] text-health", sub)}>
          Health Services
        </span>
      </div>
    </div>
  );
}
