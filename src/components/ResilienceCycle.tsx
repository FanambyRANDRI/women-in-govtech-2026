import { cn } from "@/lib/utils"

/** Week 1 "digital resilience cycle": how the four candidate services follow one citizen through a disaster. */
const stages = [
  {
    stage: "Identity",
    service: "Civil registration recovery",
    text: "A flood destroys a rural family's home and their ID papers. Biometrics restore their identity, which unlocks every other kind of aid.",
  },
  {
    stage: "Response",
    service: "Disaster relief (DMMU)",
    text: "Now in the system, they are geo-targeted for food and shelter, so aid reaches real people rather than ghost beneficiaries.",
  },
  {
    stage: "Recovery",
    service: "Cash for Work",
    ours: true,
    text: "When the water recedes, Cash for Work pays them to repair damaged roads, straight to mobile money, putting cash back into the local economy.",
  },
  {
    stage: "Food security",
    service: "FISP farmer e-voucher",
    text: "With those wages they redeem an e-voucher for subsidised seed and fertiliser, securing the next season's harvest.",
  },
]

const C = 240 // centre
const R = 150 // ring radius
const p = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const
}
const arc = (a1: number, a2: number) => {
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `M ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`
}

function Ring() {
  return (
    <svg viewBox="0 0 480 480" role="img" aria-labelledby="cycle-title" className="mx-auto w-full max-w-[min(100%,34vh)]">
      <title id="cycle-title">
        Cycle diagram: a disaster strikes, then Identity, Response, Recovery (Cash for Work) and Food security, which leads back to the start.
      </title>
      {/* faint guide ring */}
      <circle cx={C} cy={C} r={R + 44} fill="none" stroke="var(--border)" strokeDasharray="2 6" />
      {stages.map((s, i) => {
        const a1 = i * 90 + 7
        const a2 = (i + 1) * 90 - 7
        const mid = (a1 + a2) / 2
        const [nx, ny] = p(mid)
        const [lx, ly] = p(mid, R + 70)
        return (
          <g key={s.stage}>
            <path d={arc(a1, a2)} fill="none" strokeWidth={46} stroke={s.ours ? "var(--primary)" : "var(--lilac)"} strokeOpacity={s.ours ? 1 : 0.45} />
            <text x={nx} y={ny} textAnchor="middle" dominantBaseline="central" className="font-mono" fontSize={18} fontWeight={600} fill={s.ours ? "var(--primary-foreground)" : "var(--foreground)"}>
              {i + 1}
            </text>
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" className="font-display" fontSize={17} fontWeight={700} fill={s.ours ? "var(--primary)" : "var(--foreground)"}>
              {s.stage}
            </text>
          </g>
        )
      })}
      {/* direction chevrons in the gaps */}
      {[0, 90, 180, 270].map((deg) => {
        const [x, y] = p(deg)
        return (
          <path key={deg} d="M -6 -9 L 4 0 L -6 9" fill="none" stroke="var(--lilac)" strokeWidth={2.5} transform={`translate(${x} ${y}) rotate(${deg})`} />
        )
      })}
      {/* the disaster marker at the top */}
      <g transform={`translate(${C} ${C - R - 46})`}>
        <rect x={-48} y={-14} width={96} height={28} fill="var(--destructive)" />
        <text textAnchor="middle" dominantBaseline="central" className="font-mono" fontSize={13} fill="var(--primary-foreground)">Disaster</text>
      </g>
      <text x={C} y={C - 14} textAnchor="middle" className="font-display" fontSize={22} fontWeight={700} fill="var(--foreground)">One citizen,</text>
      <text x={C} y={C + 14} textAnchor="middle" className="font-display" fontSize={22} fontWeight={700} fill="var(--foreground)">four services</text>
      <text x={C} y={C + 40} textAnchor="middle" className="font-mono" fontSize={12} fill="var(--muted-foreground)">on shared DPI</text>
    </svg>
  )
}

export function ResilienceCycle() {
  return (
    <div className="grid items-center gap-6 border border-border bg-card p-5 lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)] lg:gap-5">
      <Ring />
      <div>
        <ol className="border-t border-border">
          {stages.map((s, i) => (
            <li key={s.stage} className={cn("grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-border py-1.5", s.ours && "bg-accent -mx-3 px-3")}>
              <span className={cn("font-mono text-sm", s.ours ? "text-primary" : "text-lilac")}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="leading-tight">
                  <b className={cn("font-display text-base", s.ours && "text-primary")}>{s.stage}</b>
                  <span className="block font-mono text-xs text-muted-foreground sm:ml-2 sm:inline">{s.service}{s.ours && " · our service"}</span>
                </p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 text-[13.5px] leading-snug">
          <b>Identity → survival → income → food security.</b> Built on the same digital public infrastructure, the four services turn someone hit by a
          disaster back into a productive citizen. Cash for Work is the step where they start earning again.
        </p>
      </div>
    </div>
  )
}
