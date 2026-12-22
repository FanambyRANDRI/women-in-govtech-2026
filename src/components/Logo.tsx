import { asset } from "@/content"
import { cn } from "@/lib/utils"

/**
 * The Cash for Work emblem from the team's Week 3 deck: a woman holding a hoe and a phone
 * with a confirmed payment, framed by maize and cassava. Navy line art on transparent.
 */
export function Emblem({ className, eager, decorative }: { className?: string; eager?: boolean; decorative?: boolean }) {
  return (
    <img
      src={asset("brand/emblem.webp")}
      alt={decorative ? "" : "Cash for Work emblem: a woman holding a hoe and a phone showing a confirmed payment, framed by maize and cassava"}
      width={384}
      height={385}
      loading={eager ? "eager" : "lazy"}
      className={cn("block aspect-square h-auto", className)}
    />
  )
}

/** Compact lockup for the top bar and footer. */
export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {/* On dark backgrounds the navy line art sits on a white disc so it stays visible. */}
      <span className={cn("block shrink-0", onDark && "rounded-full bg-card p-0.5")}>
        <Emblem className="size-10" eager decorative />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[-0.01em]">Cash for Work</span>
        <span className={cn("mt-1 font-mono text-[11px]", onDark ? "opacity-70" : "text-muted-foreground")}>Group 23 case study</span>
      </span>
    </span>
  )
}
