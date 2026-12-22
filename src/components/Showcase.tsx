import { useRef, useState, type KeyboardEvent } from "react"
import {
  ArrowRight, Fingerprint, Lock, MessageCircleWarning, Network, ShieldCheck, Smartphone, Sparkles, Wallet,
  Mic, CircleAlert, Hourglass, type LucideIcon,
} from "lucide-react"
import * as c from "@/content"
import { cn } from "@/lib/utils"

/* ---------- Design principles as an "approach" list ---------- */

const principleIcons: LucideIcon[] = [Mic, CircleAlert, Smartphone, Hourglass]

export function PrincipleList() {
  return (
    <ul className="border-t border-border">
      {c.principles.map(([b, t], i) => {
        const Icon = principleIcons[i] ?? Sparkles
        return (
          <li key={b} className="group grid grid-cols-[44px_minmax(0,1fr)] items-start gap-x-5 border-b border-border px-4 py-5 transition-colors hover:bg-foreground hover:text-background md:grid-cols-[44px_minmax(0,300px)_minmax(0,1fr)]">
            <span className="grid size-11 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-background/30 group-hover:text-lilac">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <b className="pt-2.5 font-display text-lg leading-snug font-semibold">{b.replace(/:$/, ".")}</b>
            <p className="col-start-2 pt-1 text-[15px] leading-snug text-muted-foreground transition-colors group-hover:text-background/75 md:col-start-3 md:pt-2.5">{t.charAt(0).toUpperCase() + t.slice(1)}</p>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- Safeguards: pick a risk area on the left, read it on the right ---------- */

const riskIcons: Record<string, LucideIcon> = {
  "Identity": Fingerprint,
  "Payments": Wallet,
  "Data protection": Lock,
  "Data exchange": Network,
  "Cybersecurity": ShieldCheck,
  "Automated decisions": MessageCircleWarning,
}

export function RiskExplorer() {
  const [i, setI] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const r = c.risks[i]

  const onKey = (e: KeyboardEvent) => {
    const n = c.risks.length
    const next = e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i - 1 + n) % n : null
    if (next === null) return
    e.preventDefault()
    setI(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" aria-label="Risk areas" onKeyDown={onKey} className="border-t border-border">
        {c.risks.map((x, k) => {
          const Icon = riskIcons[x.area] ?? ShieldCheck
          const on = k === i
          return (
            <button
              key={x.area}
              ref={(el) => { tabs.current[k] = el }}
              type="button"
              role="tab"
              id={`risk-tab-${k}`}
              aria-selected={on}
              aria-controls="risk-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setI(k)}
              className={cn(
                "flex w-full items-center gap-4 border-b border-border px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                on ? "bg-foreground text-background" : "hover:bg-accent",
              )}
            >
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-full border", on ? "border-background/30 text-lilac" : "border-border text-primary")}>
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-semibold">{x.area}</span>
              <ArrowRight className={cn("ml-auto size-4 transition-opacity", on ? "opacity-100" : "opacity-0")} aria-hidden="true" />
            </button>
          )
        })}
      </div>

      <div id="risk-panel" role="tabpanel" aria-labelledby={`risk-tab-${i}`} className="flex flex-col border border-border bg-background p-6 md:p-8">
        <p className="mb-2 font-mono text-xs text-muted-foreground">Risk area {String(i + 1).padStart(2, "0")} of {String(c.risks.length).padStart(2, "0")}</p>
        <h3 className="mb-6 text-3xl font-bold">{r.area}</h3>
        <div className="space-y-5 text-[17px] leading-relaxed">
          <div className="border-l-2 border-destructive pl-4">
            <p className="mb-1 font-mono text-xs text-destructive">Risk</p>
            <p className="text-muted-foreground">{r.risk.charAt(0).toUpperCase() + r.risk.slice(1)}</p>
          </div>
          <div className="border-l-2 border-primary pl-4">
            <p className="mb-1 font-mono text-xs text-primary">Our fix</p>
            <p>{r.fix.charAt(0).toUpperCase() + r.fix.slice(1)}</p>
          </div>
        </div>
        <p className="mt-auto border-t border-border pt-4 font-mono text-xs leading-relaxed text-accent-foreground">
          <span className="text-muted-foreground">Legal basis · </span>{r.law}
        </p>
      </div>
    </div>
  )
}
