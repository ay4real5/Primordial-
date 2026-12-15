import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showWordmark?: boolean;
}

export function Logo({
  size = "md",
  className,
  showWordmark = true,
}: LogoProps) {
  const iconSize = size === "sm" ? 52 : size === "lg" ? 88 : 64;
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl";
  const subtextSize =
    size === "sm" ? "text-[9px]" : size === "lg" ? "text-sm" : "text-[11px]";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo-badge.png"
        alt={showWordmark ? "" : "Primordial Health Services logo"}
        width={192}
        height={192}
        style={{ width: iconSize, height: iconSize }}
        className="shrink-0 rounded-full object-contain drop-shadow-sm"
      />

      {/* Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading font-bold tracking-tight text-health-dark",
              textSize
            )}
          >
            Primordial
          </span>
          <span
            className={cn(
              "font-sans font-semibold tracking-[0.12em] uppercase mt-0.5 text-health",
              subtextSize
            )}
          >
            Health Services
          </span>
        </div>
      )}
    </div>
  );
}
