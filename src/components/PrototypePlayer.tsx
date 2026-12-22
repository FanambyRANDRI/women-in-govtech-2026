import { useEffect, useRef, useState, type CSSProperties } from "react"
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, RotateCcw } from "lucide-react"
import { useLightbox } from "@/components/kit"
import * as c from "@/content"
import { cn } from "@/lib/utils"

/** Phone frame proportions (390 × 844), the size most screens were exported at. */
const FRAME = 844 / 390

/** Seconds each screen stays up; tall screens get longer so the pan can be read. */
const dwell = (s: (typeof c.screens)[number]) => (s.h / s.w > FRAME * 1.15 ? 6 : 3.4)

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(m.matches)
    const on = () => setReduced(m.matches)
    m.addEventListener("change", on)
    return () => m.removeEventListener("change", on)
  }, [])
  return reduced
}

/**
 * Auto-playing walkthrough of the nine Figma exports inside a phone frame, with the steps listed beside it
 * as chapters. Not a screen recording: the screens slide in turn, and tall ones pan down.
 */
export function PrototypePlayer() {
  const screens = c.screens
  const reduced = usePrefersReducedMotion()
  const openLightbox = useLightbox()
  const root = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const [run, setRun] = useState(0) // bumps to restart the current step's animations
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [ended, setEnded] = useState(false)

  // Play only while on screen, and start from the first step the first time it comes into view.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.45), { threshold: [0, 0.45, 0.8] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (reduced) setUserPaused(true) }, [reduced])
  useEffect(() => { setPlaying(visible && !userPaused && !ended) }, [visible, userPaused, ended])

  const go = (i: number) => {
    setEnded(false)
    setIdx((i + screens.length) % screens.length)
    setRun((r) => r + 1)
  }
  const next = () => {
    if (idx === screens.length - 1) { setEnded(true); return }
    go(idx + 1)
  }
  const replay = () => { setUserPaused(false); go(0) }

  const cur = screens[idx]
  const secs = dwell(cur)
  const state: CSSProperties["animationPlayState"] = playing ? "running" : "paused"

  return (
    <div ref={root} className="grid items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14">
      {/* Phone */}
      <div className="mx-auto flex flex-col items-center gap-4">
        <div
          className="relative overflow-hidden rounded-[30px] border-[7px] border-foreground bg-card"
          style={{ height: "min(57vh, 600px)", aspectRatio: `1 / ${FRAME}` }}
        >
          {screens.map((s, i) => {
            const r = s.h / s.w
            const pan = r > FRAME ? `${-(1 - FRAME / r) * 100}%` : "0%"
            const active = i === idx
            return (
              <div
                key={s.file}
                aria-hidden={!active}
                className={cn(
                  "absolute inset-0 bg-card transition-[opacity,transform] ease-out",
                  active ? "z-10 translate-x-0 opacity-100 delay-100 duration-500" : cn("duration-150", i < idx ? "-translate-x-6 opacity-0" : "translate-x-6 opacity-0"),
                  reduced && "transition-none",
                )}
              >
                <img
                  key={active ? `${s.file}-${run}` : s.file}
                  src={c.asset(`wireframes/${s.file}.webp`)}
                  alt={active ? s.alt : ""}
                  width={s.w}
                  height={s.h}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="block w-full"
                  style={active && r > FRAME && !reduced
                    ? ({ "--pan": pan, animation: `proto-pan ${secs}s ease-in-out both`, animationPlayState: state } as CSSProperties)
                    : undefined}
                />
              </div>
            )
          })}
          {/* A soft "tap" before moving on, so the change reads as a user action */}
          {!reduced && idx < screens.length - 1 && (
            <span
              key={`tap-${idx}-${run}`}
              aria-hidden="true"
              className="pointer-events-none absolute top-[82%] left-1/2 z-20 size-10 rounded-full bg-primary/35 ring-2 ring-primary"
              style={{ animation: `proto-tap ${secs}s ease-out both`, animationPlayState: state }}
            />
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(idx - 1)} aria-label="Previous screen" className="grid size-9 place-items-center rounded-full border border-border bg-card hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ChevronLeft className="size-4" />
          </button>
          {ended ? (
            <button type="button" onClick={replay} className="flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-sm text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <RotateCcw className="size-4" /> Replay
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play walkthrough" : "Pause walkthrough"}
              className="flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-sm text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
              {userPaused ? "Play" : "Pause"}
            </button>
          )}
          <button type="button" onClick={() => go(idx + 1)} aria-label="Next screen" className="grid size-9 place-items-center rounded-full border border-border bg-card hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ChevronRight className="size-4" />
          </button>
          <button type="button" onClick={() => openLightbox({ src: c.asset(`wireframes/${cur.file}.webp`), alt: cur.alt })} aria-label="Open this screen full size" className="grid size-9 place-items-center rounded-full border border-border bg-card hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>

      {/* Steps as chapters */}
      <div>
        <p aria-live="polite" className="sr-only">Screen {idx + 1} of {screens.length}: {cur.title}</p>
        <ol className="border-t border-border">
          {screens.map((s, i) => {
            const active = i === idx
            return (
              <li key={s.file} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "relative grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                    active ? "bg-foreground text-background" : "hover:bg-accent",
                  )}
                >
                  <span className={cn("font-mono text-sm", active ? "text-lilac" : i < idx ? "text-primary" : "text-muted-foreground")}>{s.n}</span>
                  <span>
                    <span className="font-display text-[15px] font-semibold">{s.title}</span>
                    <span className={cn("ml-2 text-[13px]", active ? "text-background/70" : "text-muted-foreground")}>{s.who}</span>
                  </span>
                  <span className={cn("hidden font-mono text-[11px] sm:inline", active ? "text-lilac" : "text-accent-foreground")}>{s.bb}</span>
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-background/20">
                      <span
                        key={`fill-${idx}-${run}`}
                        onAnimationEnd={next}
                        className="block h-full origin-left bg-lilac"
                        style={{ animation: `proto-fill ${secs}s linear both`, animationPlayState: state }}
                      />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          An animated walkthrough of the prototype screens, not a screen recording. Click a step to jump to it.
        </p>
      </div>
    </div>
  )
}
