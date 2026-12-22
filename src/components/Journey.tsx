import { useState, type ReactNode } from "react"
import {
  Banknote, ChevronsRight, ClipboardList, Fingerprint, FileText, Megaphone, MessageSquareText,
  ScanSearch, Smartphone, Tablet, UserRoundSearch, Users, Wallet, type LucideIcon,
} from "lucide-react"
import { asIs, compare } from "@/content"
import { cn } from "@/lib/utils"

/** Channel icons: how each step is done today, and how it's done after the redesign. */
const icons: Record<string, [LucideIcon, LucideIcon]> = {
  "Awareness": [Users, Megaphone],
  "Registration": [FileText, Tablet],
  "Eligibility check": [UserRoundSearch, ScanSearch],
  "Work and attendance": [ClipboardList, Fingerprint],
  "Expenditure reporting": [FileText, Wallet],
  "Payment": [Banknote, Smartphone],
  "Grievance": [Users, MessageSquareText],
}

/** As-is text comes from the fuller pain-point list; to-be and blocks from the comparison. */
const painByStep = Object.fromEntries(asIs)
const steps = compare.map(([step, today, redesigned, bb]) => ({ step, today: painByStep[step] ?? today, redesigned, blocks: bb.split(", ") }))
const allBlocks = Array.from(new Set(steps.flatMap((s) => s.blocks)))

function BlockTag({ name, on }: { name: string; on: boolean }) {
  return (
    <li className={cn("border px-1.5 py-px font-mono text-[10.5px] leading-tight", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-accent-foreground")}>
      {name}
    </li>
  )
}

/** Before → after view of the seven steps, filterable by GovStack building block. */
export function Journey({ head, aside }: { head?: ReactNode; aside?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div id="building-blocks">
      <div className="mb-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end lg:gap-8">
      {head && <div>{head}</div>}
      <div className="grid gap-2">
      {/* Summary + filter */}
      <div className="grid gap-3 border border-border bg-background px-4 py-3 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-5">
        <div className="flex items-baseline gap-2 md:flex-col md:items-start md:gap-0">
          <span className="font-display text-4xl leading-none font-bold tracking-[-0.03em] text-primary">{allBlocks.length}</span>
          <span className="max-w-[16ch] text-xs leading-snug text-muted-foreground">building blocks</span>
        </div>
        <div>
          <p id="bb-filter-label" className="sr-only">Highlight the steps that use a building block</p>
          <div role="group" aria-labelledby="bb-filter-label" className="flex flex-wrap gap-1">
            {allBlocks.map((b) => {
              const on = active === b
              return (
                <button
                  key={b}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(on ? null : b)}
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-accent-foreground hover:border-primary",
                  )}
                >
                  {b}
                </button>
              )
            })}
            {active && (
              <button type="button" onClick={() => setActive(null)} className="px-2 py-1 font-mono text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
                Show all
              </button>
            )}
          </div>
        </div>
      </div>
      {aside}
      </div>
      </div>

      {/* As-is → gap → To-be: one horizontal row per step */}
      <div aria-hidden="true" className="mb-2 hidden grid-cols-[minmax(0,1fr)_minmax(150px,0.5fr)_minmax(0,1.3fr)] items-end gap-x-3 lg:grid">
        <div className="border-b-4 border-destructive pb-1">
          <span className="font-display text-lg font-bold">As-is</span>
          <span className="ml-2 font-mono text-xs text-muted-foreground">today, on paper</span>
        </div>
        <div className="pb-1 text-center">
          <span className="font-display text-lg font-bold text-lilac">Gap</span>
          <span className="ml-2 font-mono text-[11px] text-muted-foreground">building blocks</span>
        </div>
        <div className="border-b-4 border-primary pb-1">
          <span className="font-display text-lg font-bold">To-be</span>
          <span className="ml-2 font-mono text-xs text-muted-foreground">redesigned on GovStack</span>
        </div>
      </div>

      <ol className="space-y-1">
        {steps.map((s, i) => {
          const dim = active !== null && !s.blocks.includes(active)
          const [TodayIcon, NewIcon] = icons[s.step] ?? [FileText, Tablet]
          const num = String(i + 1).padStart(2, "0")
          return (
            <li
              key={s.step}
              className={cn(
                "grid gap-x-3 transition-opacity duration-200 lg:grid-cols-[minmax(0,1fr)_minmax(150px,0.5fr)_minmax(0,1.3fr)] lg:items-stretch",
                dim && "opacity-25",
              )}
            >
              {/* As-is */}
              <div className="flex gap-3 border border-border bg-muted px-3 py-1.5">
                <TodayIcon className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] text-muted-foreground lg:hidden">{num} · As-is</p>
                  <p className="text-sm leading-snug text-muted-foreground"><b className="font-display font-semibold text-destructive">{s.step}.</b> {s.today}</p>
                </div>
              </div>

              {/* Gap: a horizontal line with arrow, building blocks sitting on it */}
              <div className="relative flex items-center justify-start py-4 lg:justify-center lg:py-0">
                <span aria-hidden="true" className="absolute top-1/2 right-2 left-2 hidden h-px bg-lilac lg:block" />
                <ChevronsRight aria-hidden="true" className="absolute top-1/2 right-0 hidden size-5 -translate-y-1/2 text-lilac lg:block" />
                <span aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-px bg-lilac lg:hidden" />
                <ul className="relative flex flex-wrap justify-start gap-1 pl-10 lg:items-center lg:justify-center lg:px-4" aria-label="GovStack building blocks">
                  {s.blocks.map((b) => <BlockTag key={b} name={b} on={active === b} />)}
                </ul>
              </div>

              {/* To-be */}
              <div className="flex gap-3 border border-border border-l-4 border-l-primary bg-card px-3 py-1.5">
                <NewIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] text-muted-foreground lg:hidden">{num} · To-be</p>
                  <p className="text-sm leading-snug text-foreground"><b className="font-display font-semibold text-primary">{s.step}.</b> {s.redesigned}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
