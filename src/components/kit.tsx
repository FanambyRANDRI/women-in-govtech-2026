import { createContext, useContext, useState, type ReactNode } from "react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { glossary } from "@/content"
import { cn } from "@/lib/utils"

/* ---------- Section: small eyebrow, then content at full width ---------- */

export type Tone = "plain" | "muted" | "ink"

const SectionCtx = createContext<{ num: string; name: string; note?: string; ink: boolean }>({ num: "", name: "", ink: false })

export function Section({
  id, num, name, note, tone = "plain", children,
}: { id?: string; num: string; name: string; note?: string; tone?: Tone; children: ReactNode }) {
  const ink = tone === "ink"
  return (
    <section id={id} className={cn("border-t border-border", tone === "muted" && "bg-card", ink && "border-t-0 bg-foreground text-background")}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionCtx.Provider value={{ num, name, note, ink }}>{children}</SectionCtx.Provider>
      </div>
    </section>
  )
}

/** Small "▪ 01 Context" label at the top of a section. */
export function Eyebrow() {
  const { num, name, note, ink } = useContext(SectionCtx)
  return (
    <p className={cn("mb-4 flex items-center gap-2.5 font-mono text-[13px]", ink ? "text-background/70" : "text-muted-foreground")}>
      <span aria-hidden="true" className="size-1.5 bg-lilac" />
      <span className={ink ? "text-lilac" : "text-accent-foreground"}>{num}</span>
      <span>{name}{note && ` · ${note}`}</span>
    </p>
  )
}

/** One screen's worth of a section: at least the window's height below the sticky header, content centred. */
export function Screen({
  children, className, eyebrow, fit = true,
}: { children: ReactNode; className?: string; eyebrow?: boolean; fit?: boolean }) {
  return (
    <div className={cn("flex flex-col justify-center py-10 lg:py-8", fit && "lg:min-h-[calc(100svh-4.5rem)]", className)}>
      {eyebrow && <Eyebrow />}
      {children}
    </div>
  )
}

/** Split section header: two-tone title on the left, short intro and an optional action on the right. */
export function SectionHead({
  title, accent, lead, action, onDark, className,
}: { title: ReactNode; accent?: ReactNode; lead?: ReactNode; action?: ReactNode; onDark?: boolean; className?: string }) {
  return (
    <div className={cn("mb-5 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-14", className)}>
      <h2 className="text-[clamp(1.9rem,min(3.4vw,5.2vh),3rem)] leading-[1.04] font-bold">
        {title}
        {accent && <><br /><span className={onDark ? "text-lilac" : "text-accent-foreground"}>{accent}</span></>}
      </h2>
      {(lead || action) && (
        <div className="max-w-[54ch] lg:justify-self-end lg:pb-1.5">
          {lead && <p className={cn("text-base leading-relaxed", onDark ? "text-background/75" : "text-muted-foreground")}>{lead}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-5 max-w-[22ch] text-4xl font-bold md:text-5xl">{children}</h2>
}

export function H3({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <h3 id={id} className={cn("mt-16 mb-3 text-2xl font-semibold md:text-3xl", className)}>{children}</h3>
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-8 max-w-[68ch] text-lg text-muted-foreground", className)}>{children}</p>
}

/* ---------- Placeholder the user still has to fill in ---------- */

export function Todo({ children }: { children: ReactNode }) {
  return <mark className="bg-accent px-1 font-mono text-[0.85em] text-accent-foreground">{children}</mark>
}

/** Renders text, highlighting any "[...]" placeholder inside it. */
export function WithTodos({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? <Todo key={i}>{part}</Todo> : part,
      )}
    </>
  )
}

/* ---------- Acronym with a definition on hover/focus ---------- */

export function Abbr({ k }: { k: keyof typeof glossary }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <abbr tabIndex={0} className="cursor-help no-underline decoration-muted-foreground decoration-dotted underline-offset-4 [text-decoration-line:underline]">
          {k}
        </abbr>
      </TooltipTrigger>
      <TooltipContent>{glossary[k]}</TooltipContent>
    </Tooltip>
  )
}

/* ---------- Lightbox ---------- */

type Shot = { src: string; alt: string }
const LightboxCtx = createContext<(s: Shot) => void>(() => {})

export const useLightbox = () => useContext(LightboxCtx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [shot, setShot] = useState<Shot | null>(null)
  return (
    <LightboxCtx.Provider value={setShot}>
      {children}
      <Dialog open={!!shot} onOpenChange={(o) => !o && setShot(null)}>
        <DialogContent className="max-h-[94vh] w-[min(96vw,1500px)] max-w-[min(96vw,1500px)] overflow-auto bg-card p-3 sm:max-w-[min(96vw,1500px)]">
          <DialogTitle className="sr-only">Enlarged image</DialogTitle>
          <DialogDescription className="sr-only">{shot?.alt}</DialogDescription>
          {shot && <img src={shot.src} alt={shot.alt} className="mx-auto block h-auto max-h-[86vh] w-auto max-w-full" />}
        </DialogContent>
      </Dialog>
    </LightboxCtx.Provider>
  )
}

export function Zoom({
  src, alt, w, h, className, imgClassName, eager,
}: { src: string; alt: string; w: number; h: number; className?: string; imgClassName?: string; eager?: boolean }) {
  const open = useContext(LightboxCtx)
  return (
    <button
      type="button"
      onClick={() => open({ src, alt })}
      aria-label={`Enlarge: ${alt}`}
      className={cn("group block w-full cursor-zoom-in border border-border bg-card p-0 transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
    >
      <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} className={cn("block h-auto w-full", imgClassName)} />
    </button>
  )
}

export function Figure({ children, caption, className, id }: { children: ReactNode; caption: ReactNode; className?: string; id?: string }) {
  return (
    <figure id={id} className={cn("my-10", className)}>
      <div className="brackets">{children}</div>
      <figcaption className="mt-2.5 font-mono text-[13px] leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
