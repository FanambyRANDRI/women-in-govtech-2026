import { useEffect, useState } from "react"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bpmn } from "@/components/Bpmn"
import { Journey } from "@/components/Journey"
import { ResilienceCycle } from "@/components/ResilienceCycle"
import { Storyboard } from "@/components/Storyboard"
import { Emblem, Logo } from "@/components/Logo"
import { Abbr, Figure, Screen, Section, SectionHead, Zoom } from "@/components/kit"
import { PrincipleList, RiskExplorer } from "@/components/Showcase"
import { PrototypePlayer } from "@/components/PrototypePlayer"
import * as c from "@/content"
import { cn } from "@/lib/utils"

const PORTFOLIO = "https://fanambyrandri.github.io/portfolio/"

/* Cells in shadcn's Table default to nowrap; prose tables need wrapping. */
const td = "whitespace-normal align-top py-3"
const th = "font-mono text-xs font-normal text-muted-foreground"

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [ids])
  return active
}

function Header() {
  const active = useActiveSection(c.nav.map((n) => n.id))
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 md:px-8">
        <a href="#top" className="no-underline" aria-label="Cash for Work, back to top"><Logo /></a>
        <nav aria-label="Sections" className="-mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:w-auto lg:px-0 [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max gap-0.5 rounded-full border border-border bg-card p-1 text-[14px]">
            {c.nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={cn(
                    "block whitespace-nowrap rounded-full px-3.5 py-1.5 text-muted-foreground no-underline transition-colors hover:bg-accent hover:text-foreground",
                    active === n.id && "bg-foreground text-background hover:bg-foreground hover:text-background",
                  )}
                >{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild size="sm" className="hidden no-underline xl:inline-flex">
          <a href="#build">See the build <ArrowDown /></a>
        </Button>
      </div>
    </header>
  )
}

function Hero() {
  const stats: [string, string][] = [
    ["7", "paper steps redesigned, each mapped to a GovStack building block"],
    ["8", "GovStack building blocks reused across the service"],
    ["9", "prototype screens for the registration flow"],
    ["1,000+", "applicants from 85 countries; about 200 women selected for the cohort"],
  ]
  return (
    <>
      {/* Dark hero panel */}
      <div id="top" className="px-3 pt-3 md:px-5 md:pt-5">
        <div className="relative mx-auto flex max-w-[1440px] flex-col justify-center overflow-hidden bg-foreground text-background lg:min-h-[calc(100svh-6.25rem)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(var(--background)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:linear-gradient(160deg,black,transparent_60%)]"
          />
          <div className="relative mx-auto grid w-full max-w-[1200px] gap-12 px-5 pt-8 pb-14 md:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-[5vh]">
            <div className="flex flex-col">
              <div className="mb-8 flex items-center gap-5 lg:mb-[4vh]">
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-background md:size-20">
                  <Emblem eager className="size-12 md:size-16" />
                </span>
                <div className="flex flex-col gap-3 font-mono text-[13px] text-background/70">
                  <a href={PORTFOLIO} className="inline-flex items-center gap-1.5 text-background/70 no-underline hover:text-background">
                    <ArrowLeft className="size-3.5" /> Fanamby Randriamahenintsoa
                  </a>
                  <p>
                    Case study · <a href={c.CHALLENGE_URL} target="_blank" rel="noopener" className="text-background decoration-background/40">GovStack Women in GovTech Challenge 2026</a>
                  </p>
                </div>
              </div>
              <h1 className="mb-[2.5vh] text-[clamp(2.3rem,min(4.4vw,6.6vh),3.9rem)] leading-[0.98] font-extrabold">
                Redesigning Zambia's Cash for Work programme as <span className="text-lilac">digital public infrastructure</span>
              </h1>
              <p className="max-w-[58ch] text-lg leading-relaxed text-background/75 lg:text-[clamp(1rem,2.2vh,1.25rem)]">
                <a href={c.src.scale.href} target="_blank" rel="noopener" className="text-inherit decoration-background/40">Cash for Work</a> is the Zambian government's drought-response programme: a temporary income for the most vulnerable people doing community
                work, ZMW 60 a day for 10 working days a month. It runs on paper; our team redesigned it as a digital service.{" "}
                <span className="text-background">I led the development side: the BPMN process model and the application form on <a href={c.src.liquio.href} target="_blank" rel="noopener" className="text-inherit decoration-background/40">Liquio</a>.</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-[4vh]">
                <Button asChild size="lg" className="h-12 bg-background px-6 text-base text-foreground no-underline hover:bg-accent">
                  <a href="#build">See the build I led <ArrowDown /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 border-background/40 bg-transparent px-6 text-base text-background no-underline hover:bg-background/10 hover:text-background">
                  <a href="#building-blocks">The solution</a>
                </Button>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] text-background/60">
                <span>Jump to:</span>
                <a href="#bpmn" className="text-background decoration-background/40">BPMN process model</a>
                <a href="#liquio-form" className="text-background decoration-background/40">Liquio form</a>
                <a href="#team" className="text-background decoration-background/40">Team</a>
              </p>
            </div>

            {/* Three prototype screens, with a stat card over them */}
            <div className="relative w-full lg:max-w-[min(100%,64vh)] lg:justify-self-end">
              <div className="grid grid-cols-3 items-start gap-4 sm:gap-5">
                {[c.screens[0], c.screens[4], c.screens[6]].map((s, i) => (
                  <img
                    key={s.file}
                    src={c.asset(`wireframes/${s.file}.webp`)}
                    alt={`Prototype screen: ${s.alt}`}
                    width={s.w}
                    height={s.h}
                    className={cn("block h-auto w-full rounded-[14px] ring-1 ring-background/25", i === 1 && "mt-12", i === 2 && "mt-5")}
                  />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 w-[min(100%,240px)] translate-y-1/3 bg-primary p-5 text-primary-foreground sm:-left-4 lg:translate-y-1/4">
                <p className="font-display text-4xl font-bold tracking-[-0.02em]">ZMW 600</p>
                <p className="mt-1 text-sm leading-snug text-primary-foreground/85">a month for ten days of community work, paid by mobile money in the redesign</p>
              </div>
            </div>
          </div>
          <a href="#overview" className="absolute right-6 bottom-5 hidden items-center gap-1.5 font-mono text-xs text-background/60 no-underline hover:text-background lg:inline-flex">
            Scroll to explore <ArrowDown className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Bento overview + big numbers */}
      <div id="overview" className="mx-auto max-w-[1200px] px-5 pt-20 pb-16 md:px-8 md:pb-20">
        <div className="grid gap-3 md:grid-cols-3 md:grid-rows-2">
          <div className="flex flex-col bg-accent p-7 md:col-span-2 md:row-span-2 md:p-9">
            <p className="mb-3 font-mono text-xs text-accent-foreground">My role</p>
            <p className="max-w-[20ch] text-3xl leading-tight font-bold md:text-4xl">Development lead, from process model to working form</p>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-muted-foreground">
              I led the development team: modelling the service in <Abbr k="BPMN" />, mapping the To-Be service onto it, and designing the application form and its interaction on Liquio.
              I co-presented the final pitch with Temwani Msiska.
            </p>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 font-mono text-sm">
              <a href="#bpmn" className="inline-flex items-center gap-1.5">BPMN model <ArrowRight className="size-4" /></a>
              <a href="#liquio-form" className="inline-flex items-center gap-1.5">Liquio form <ArrowRight className="size-4" /></a>
            </div>
          </div>
          <div className="flex flex-col border border-border bg-card p-6">
            <p className="mb-3 font-mono text-xs text-muted-foreground">Team</p>
            <p className="text-xl font-semibold">Group 23</p>
            <p className="mt-2 text-[15px] text-muted-foreground">Six weeks, February to March 2026. Liquio, Figma and GovStack building blocks.</p>
            <a href="#team" className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-sm">See the team <ArrowRight className="size-4" /></a>
          </div>
          <div className="flex flex-col bg-foreground p-6 text-background">
            <p className="mb-3 font-mono text-xs text-background/60">Result</p>
            <p className="text-2xl leading-tight font-bold">Graduated with distinction</p>
            <p className="mt-2 text-[15px] text-background/75">Every member of the team, after presenting the final pitch.</p>
          </div>
        </div>

        <dl className="mt-14 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([k, v], i) => (
            <div key={k} className={cn("pr-6", i > 0 && "lg:border-l lg:border-border lg:pl-6")}>
              <dt className="font-display text-5xl font-medium tracking-[-0.03em] md:text-6xl">{k}</dt>
              <dd className="mt-2 max-w-[28ch] text-[15px] leading-snug text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-12 max-w-[90ch] border-t border-border pt-5 text-[13px] leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Note:</strong> this is a design proposal from a training challenge, not a system deployed in Zambia.
          The programme, agencies and digital systems are real. The redesign, personas and prototype are our own work.
        </p>
      </div>
    </>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />

        {/* 01 CONTEXT */}
        <Section id="context" num="01" name="Context">
          <Screen eyebrow>
            <SectionHead
              title="A recovery programme,"
              accent="right after the response"
              lead="When drought or floods hit Zambia, four public services pick up one after another. Emergency relief keeps people alive; Cash for Work comes next, in recovery, giving them paid work rebuilding their community."
            />
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
              <ResilienceCycle />
              <aside className="flex flex-col border border-border bg-card p-5">
                <h3 className="text-xl font-bold">Why we picked <span className="text-primary">Cash for Work</span></h3>
                <p className="text-sm text-muted-foreground">Of the four services, for three reasons.</p>
                <ol className="mt-2">
                  {([
                    ["Scale", <>Cabinet approved expanding it from 87 to all 116 districts, targeting over 1.5 million people: Zambia's largest government-to-person (<Abbr k="G2P" />) programme.</>, c.src.scale],
                    ["Real momentum", <><Abbr k="OpenG2P" /> is rolled out, <Abbr k="MOSIP" />-based ID checks were used for drought relief, and the Government Service Bus is live.</>, c.src.momentum],
                    ["A clear gap", "The first phase ran on paper registers and paper returns, so the before and after were easy to show.", null],
                  ] as [string, React.ReactNode, { href: string; by: string } | null][]).map(([t, d, ref], i) => (
                    <li key={t} className="grid grid-cols-[1.75rem_minmax(0,1fr)] border-b border-border py-2 last:border-0">
                      <span className="font-mono text-sm text-accent-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <b className="font-display text-base">{t}</b>
                        <p className="text-[13.5px] leading-snug text-muted-foreground">{d}</p>
                        {ref && <a href={ref.href} target="_blank" rel="noopener" className="font-mono text-[11px] text-muted-foreground">Source: {ref.by} ↗</a>}
                      </div>
                    </li>
                  ))}
                </ol>
                <Accordion type="single" collapsible className="mt-auto border-t border-border">
                  <AccordionItem value="scoring" className="border-0">
                    <AccordionTrigger className="py-3 font-mono text-[13px]">How we compared the four services</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-3 text-sm text-muted-foreground">
                        We scored each service on ten benefits and seven costs. The ratios came out close, between 0.35 and 0.38, so the three reasons above decided it.
                      </p>
                      <Figure className="mt-0" caption="Cash for Work scored highest on benefit (50) and also cost more to change (19).">
                        <Zoom src={c.asset("diagrams/cost-benefit.webp")} alt="Scatter chart of benefit versus cost for the four candidate services. Cash for Work has the highest benefit score." w={1200} h={720} />
                      </Figure>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </aside>
            </div>
          </Screen>
        </Section>

        {/* 02 Problem statement */}
        <Section id="people" num="02" name="Problem statement" tone="muted">
          <Screen eyebrow>
            <SectionHead
              title="Meet Bwalya,"
              accent="and who handles her case"
              lead={<>When the drought hit, Bwalya's crops failed. She didn't want a handout: Cash for Work let her earn <b className="text-foreground">ZMW 600 a month</b> for ten days of community work. <span className="text-destructive">But here's what actually happened…</span> <span className="font-mono text-xs">(The six personas are fictional composites of real roles.)</span></>}
            />
            <Storyboard />

            <blockquote className="mt-4 grid gap-x-10 gap-y-2 border-l-4 border-destructive bg-card py-4 pr-6 pl-6 lg:grid-cols-[140px_minmax(0,1fr)]">
              <p className="font-mono text-xs leading-relaxed text-destructive">Problem statement</p>
              <p className="font-display text-lg leading-snug font-medium tracking-[-0.01em]">
                People enrolled in Cash for Work go through a fragmented, paper-based process. It delays their pay, exposes the programme to fraud,
                and gives them no way to see their own application or raise a complaint. Supervisors and finance officers have no real-time data,
                so errors are found late and fixed by hand.
              </p>
            </blockquote>
            <Accordion type="single" collapsible className="mt-3 border-y border-border">
              <AccordionItem value="gaps">
                <AccordionTrigger className="font-mono text-sm">Who could be left out by "going digital": 5 inclusion gaps</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 max-w-[68ch] text-[15px] text-muted-foreground">A digital service can exclude people as easily as a paper one, just in different ways. Gender came first.</p>
                  <div className="border border-border bg-card">
                    <Table className="min-w-[620px]">
                      <TableHeader><TableRow><TableHead className={th}>Gap</TableHead><TableHead className={th}>What happens today</TableHead><TableHead className={th}>What we designed for</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {c.gaps.map((g) => (
                          <TableRow key={g.gap} className={cn(g.hl && "bg-accent hover:bg-accent")}>
                            <TableCell className={cn(td, "font-semibold")}>{g.gap}</TableCell>
                            <TableCell className={cn(td, "text-muted-foreground")}>{g.today}</TableCell>
                            <TableCell className={td}>{g.fix}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Screen>
        </Section>

        {/* 03 SOLUTION */}
        <Section id="problem" num="03" name="Solution">
          <Screen eyebrow>
            <Journey
              head={<>
                <h2 className="text-[clamp(1.9rem,min(3.4vw,5.2vh),3rem)] leading-[1.04] font-bold">From seven paper steps<br /><span className="text-accent-foreground">to a digital service</span></h2>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">Each step keeps its purpose but changes its channel, built from a named <a href={c.src.specs.href} target="_blank" rel="noopener">GovStack building block</a>. That reuse is the point of the challenge.</p>
              </>}
              aside={
                <div className="flex items-center gap-3 border border-border border-l-4 border-l-primary bg-card px-3 py-2">
                  <img src={c.asset("personas/bwalya.webp")} alt="" width={360} height={360} loading="lazy" className="size-10 shrink-0 rounded-full border border-border bg-accent object-cover object-top" />
                  <p className="text-sm leading-snug">
                    <span className="font-mono text-[11px] text-muted-foreground">The outcome we designed for · </span>
                    <b className="font-display">Bwalya registers once, works 10 days, and gets ZMW 600 on mobile money within 48 hours.</b>
                  </p>
                </div>
              }
            />
          </Screen>
        </Section>

        {/* 04 DESIGN */}
        <Section id="design" num="04" name="Design" tone="muted">
          <Screen eyebrow>
            <SectionHead
              title="Registration prototype:"
              accent="nine screens"
              lead="The team prototyped the registration flow in Figma. Joseph, the field agent, holds the tablet while Bwalya answers, one topic per screen."
            />
            <PrototypePlayer />
          </Screen>
          <Screen>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14">
              <div>
                <h3 className="text-3xl leading-tight font-bold">How we designed it</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Four rules behind every screen, including the one we didn't get to.</p>
              </div>
              <PrincipleList />
            </div>
          </Screen>
        </Section>

        {/* 05 BUILD */}
        <Section id="build" num="05" name="Build" note="the part I led">
          <Screen eyebrow>
            <SectionHead
              title="From process model"
              accent="to working form"
              lead={<>I led the development stream: the BPMN process model with the To-Be service mapped onto it, and the application form on <a href={c.src.liquio.href} target="_blank" rel="noopener">Liquio</a>, GovStack's low-code workflow platform.</>}
            />
            <Figure id="bpmn" className="my-0" caption={<><b className="font-sans text-foreground">The process model (<Abbr k="BPMN" />)</b> · one lane per role, automated steps marked · redrawn from the Liquio model (the live one needs a sandbox login)</>}>
              <ScrollArea className="bpmn w-full border border-border bg-card" aria-label="BPMN diagram, scroll horizontally">
                <div className="p-2"><Bpmn /></div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </Figure>
          </Screen>

          <Screen>
            <div id="liquio-form" className="mb-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end lg:gap-14">
              <h3 className="text-3xl leading-tight font-bold">The application form on Liquio</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                It covers consent and registration: submitting it triggers everything after. A consent screen, then three short steps so one topic fits on one
                tablet screen, ending with a generated "check your answers" PDF. Screenshots of the working form with test data.
              </p>
            </div>
            <Tabs defaultValue="consent">
              <ScrollArea className="w-full">
                <TabsList variant="line" className="mb-2 h-auto gap-4 p-0">
                  {c.liquio.map((l) => (
                    <TabsTrigger key={l.id} value={l.id} className="flex-none px-0 font-mono text-[13px]">{l.tab}</TabsTrigger>
                  ))}
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
              {c.liquio.map((l) => (
                <TabsContent key={l.id} value={l.id}>
                  <Figure className="mt-4 mb-0" caption={l.cap}>
                    <Zoom src={c.asset(`liquio/${l.file}.webp`)} alt={l.alt} w={l.w} h={l.h} className="w-fit max-w-full" imgClassName="max-h-[52vh] w-auto max-w-full" />
                  </Figure>
                </TabsContent>
              ))}
            </Tabs>
          </Screen>

          <Screen>
            <div className="mb-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end lg:gap-14">
              <h3 className="text-3xl leading-tight font-bold">How the pieces connect</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                The team's domain model shows who touches which record. Its Beneficiary entity lists the same fields the form collects:
                ID number, name, age, gender, mobile money number, district and ward.
              </p>
            </div>
            <Figure className="my-0" caption="Domain model: actors, processes and infrastructure. Click to enlarge.">
              <Zoom src={c.asset("diagrams/domain-model.webp")} alt="Domain model: actors (beneficiary, ward committees, local authority, ministry, exclusion lists), processes (registration, worksite, attendance, expenditure return, payment) and infrastructure (OpenG2P, MOSIP, G2P Bridge, PBMS), with the relationships between them" w={1486} h={722} className="mx-auto w-fit max-w-full" imgClassName="max-h-[56vh] w-auto max-w-full" />
            </Figure>
          </Screen>

          <Screen fit={false} className="pt-4">
            <div className="max-w-[68ch] border-l-2 border-lilac pl-5">
              <h4 className="mb-2 text-xl font-semibold">How review shaped the model</h4>
              <p className="text-[15px] text-muted-foreground">
                Our mentors, {c.MENTORS.join(" and ")}, found the service definition strong but said the first process model, while "a good foundation",
                lacked swimlane logic and error handling. The final model has a lane per role, automated steps kept apart from human ones, gateways for
                eligibility and payroll approval, and rejection paths that end the process cleanly.
              </p>
            </div>
            <Accordion type="single" collapsible className="mt-6 border-y border-border">
              <AccordionItem value="feedback">
                <AccordionTrigger className="font-mono text-sm">Each feedback point and what changed</AccordionTrigger>
                <AccordionContent>
                  <div className="border border-border bg-background">
                    <Table className="min-w-[600px]">
                      <TableHeader><TableRow><TableHead className={th}>Feedback</TableHead><TableHead className={th}>What we changed</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {c.feedback.map(([f, ch]) => (
                          <TableRow key={f}>
                            <TableCell className={cn(td, "w-[42%] text-muted-foreground")}>{f}</TableCell>
                            <TableCell className={td}>{ch}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Accordion type="single" collapsible className="border-b border-border">
              <AccordionItem value="list">
                <AccordionTrigger className="font-mono text-sm">Read the process as a list</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal space-y-2 pl-6 text-[15px] marker:font-mono marker:text-primary">
                    {c.processList.map(([b, t]) => <li key={b}><b>{b}</b> {t}</li>)}
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Accordion type="single" collapsible className="border-b border-border">
              <AccordionItem value="reuse">
                <AccordionTrigger className="font-mono text-sm">Built to be reused, and honest gaps</AccordionTrigger>
                <AccordionContent>
                  <div className="grid gap-10 md:grid-cols-2">
                    <div>
                      <h4 className="mb-3 text-lg font-semibold">Built to be reused</h4>
                      <ul className="space-y-3 text-[15px] text-muted-foreground">
                        {c.reuse.map(([b, t]) => <li key={b} className="border-t border-border pt-3"><b className="text-foreground">{b}</b> {t}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3 text-lg font-semibold">Honest gaps</h4>
                      <ul className="space-y-3 text-[15px] text-muted-foreground">
                        {c.honestGaps.map((t) => <li key={t} className="border-t border-border pt-3">{t}</li>)}
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="model">
                <AccordionTrigger className="font-mono text-sm">Data model (12 fields, 4 groups)</AccordionTrigger>
                <AccordionContent>
                  <div className="border border-border bg-card">
                    <Table className="min-w-[640px]">
                      <TableHeader><TableRow><TableHead className={th}>Group</TableHead><TableHead className={th}>Field</TableHead><TableHead className={th}>Liquio variable</TableHead><TableHead className={th}>Used for</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {c.dataModel.flatMap((g) => g.rows.map(([f, v, u], i) => (
                          <TableRow key={g.group + f}>
                            {i === 0 && <TableCell rowSpan={g.rows.length} className={cn(td, "border-r border-border font-mono text-xs")}>{g.group}</TableCell>}
                            <TableCell className={td}>{f}</TableCell>
                            <TableCell className={cn(td, "font-mono text-xs", v === "not built yet" && "text-destructive italic")}>{v}</TableCell>
                            <TableCell className={cn(td, "text-muted-foreground")}>{u}</TableCell>
                          </TableRow>
                        )))}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Screen>
        </Section>

        {/* 06 SAFEGUARDS */}
        <Section id="safeguards" num="06" name="Safeguards" tone="muted">
          <Screen eyebrow>
            <SectionHead
              title="Risks we named,"
              accent="and the law behind each fix"
              lead="Putting biometrics and payments for 1.5 million people online creates new risks. We proposed a fix for each one, tied to a Zambian law or policy."
            />
            <RiskExplorer />
            <Accordion type="single" collapsible className="mt-5 border-y border-border">
              <AccordionItem value="more-risks">
                <AccordionTrigger className="font-mono text-sm">Zambia's DPI stack today</AccordionTrigger>
                <AccordionContent>
                  <div className="border border-border bg-card">
                    <Table className="min-w-[600px]">
                      <TableHeader><TableRow><TableHead className={th}>Component</TableHead><TableHead className={th}>System</TableHead><TableHead className={th}>Status</TableHead><TableHead className={th}>Governed by</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {c.dpi.map((row) => <TableRow key={row[0]}>{row.map((x, i) => <TableCell key={i} className={cn(td, i === 0 && "font-semibold")}>{x}</TableCell>)}</TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                  <p className="mt-3 font-mono text-[13px] text-muted-foreground">
                    Mapped with the <a href={c.src.dpimap.href} target="_blank" rel="noopener">UCL DPI Map</a>. Fixes draw on Zambia's{" "}
                    <a href={c.src.dpa.href} target="_blank" rel="noopener">Data Protection Act, 2021</a> and the UN's{" "}
                    <a href={c.src.safeguards.href} target="_blank" rel="noopener">Universal DPI Safeguards Framework</a>, which{" "}
                    <a href={c.src.zmSafeguards.href} target="_blank" rel="noopener">Zambia has begun to apply</a>.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Screen>
        </Section>

        {/* 07 OUTCOME */}
        <Section id="outcome" num="07" name="Outcome" tone="ink">
          <Screen eyebrow>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <div>
                <h2 className="text-[clamp(2rem,min(3.4vw,5.8vh),3rem)] leading-[1.04] font-bold">How it ended,<br /><span className="text-lilac">and what I'd do next</span></h2>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-background/75">
                  Temwani Msiska and I presented the final pitch for the team. We told it through Bwalya's journey, before and after, and I covered the
                  architecture and the safeguards. Every member of Group 23 graduated from the challenge with distinction.
                </p>
                <h3 className="mt-8 mb-3 font-mono text-sm font-normal text-background/60">Next steps if this continued</h3>
                <ul className="space-y-3 text-[15px] text-background/80">
                  {c.nextSteps.map((t) => (
                    <li key={t} className="flex gap-3 border-t border-background/15 pt-3"><ArrowRight className="mt-1 size-4 shrink-0 text-lilac" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-mono text-sm font-normal text-background/60">What I took from it</h3>
                <ol className="space-y-3">
                  {c.learned.map((t, i) => (
                    <li key={i} className="border border-background/15 bg-background/[0.06] p-5">
                      <span className="mb-3 grid size-9 place-items-center rounded-full border border-background/30 font-mono text-sm text-lilac">{i + 1}</span>
                      <p className="text-base leading-relaxed text-background/90">{t}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Screen>
        </Section>

        {/* 08 TEAM */}
        <Section id="team" num="08" name="Team" tone="muted">
          <Screen eyebrow fit={false}>
            <SectionHead
              title="Group 23"
              lead={<>Six people in two streams. All of us worked on the service blueprint, the wireframes, the mid-fidelity prototype and the service architecture.</>}
            />
            <div className="grid gap-px border-y-2 border-foreground bg-border sm:grid-cols-2">
              <div className="bg-background p-5">
                <p className="font-mono text-xs text-muted-foreground">Team lead</p>
                <p className="mt-1 font-display text-xl font-semibold">{c.TEAM_LEAD.name}</p>
                <p className="text-sm text-muted-foreground">{c.TEAM_LEAD.note}</p>
              </div>
              <div className="bg-background p-5">
                <p className="font-mono text-xs text-muted-foreground">Mentors</p>
                {c.MENTORS.map((m) => (
                  <p key={m} className="mt-1 font-display text-xl font-semibold">{m}</p>
                ))}
              </div>
              {c.streams.map((s) => (
                <div key={s.name} className="bg-background p-5">
                  <p className="font-mono text-xs text-muted-foreground">{s.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.work}</p>
                  <ul className="mt-2">
                    {s.members.map((m) => (
                      <li key={m.name} className="border-b border-border py-2.5 last:border-0">
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <b className="font-display text-lg font-semibold">{m.name}</b>
                          {m.lead && <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] text-accent-foreground">Lead</span>}
                        </div>
                        {m.note && <p className="mt-0.5 text-sm text-muted-foreground">{m.note}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Screen>
        </Section>

        {/* 09 GLOSSARY */}
        <Section num="09" name="Glossary">
          <Screen eyebrow fit={false}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14">
              <div>
                <h2 className="text-4xl leading-[1.04] font-bold">Acronyms<br /><span className="text-accent-foreground">and sources</span></h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Hover any dotted term on the page, or open the list. Every outside source the page cites is listed below.</p>
              </div>
              <Accordion type="single" collapsible className="border-y border-border">
                <AccordionItem value="glossary">
                  <AccordionTrigger className="text-lg font-semibold">All {Object.keys(c.glossary).length} acronyms</AccordionTrigger>
                  <AccordionContent>
                    <dl className="grid gap-x-10 sm:grid-cols-2">
                      {Object.entries(c.glossary).map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-b border-ledger py-2 text-[15px]">
                          <dt className="font-mono text-sm font-medium">{k}</dt><dd className="text-muted-foreground">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="sources">
                  <AccordionTrigger className="text-lg font-semibold">Sources and further reading ({Object.keys(c.src).length})</AccordionTrigger>
                  <AccordionContent>
                    <ul>
                      {Object.values(c.src).map((r) => (
                        <li key={r.href} className="grid gap-x-6 border-b border-ledger py-2 text-[15px] sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                          <span><a href={r.href} target="_blank" rel="noopener">{r.title}</a> <span className="font-mono text-xs text-muted-foreground">· {r.by}</span></span>
                          <span className="text-muted-foreground">For {r.used}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Screen>
        </Section>
      </main>

      <footer className="bg-foreground text-background">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <Logo onDark className="mb-5 text-background" />
            <p className="max-w-[56ch] text-sm text-background/70">
              Case study by Group 23, GovStack Women in GovTech Challenge 2026.
              Emblem and illustrations by the team.
            </p>
            <p className="mt-2 font-mono text-xs text-background/50">© 2026 Fanamby Randriamahenintsoa</p>
          </div>
          <Separator className="bg-background/20 md:hidden" />
          <ul className="flex gap-6 font-mono text-[13px]">
            {[["Portfolio", PORTFOLIO], ["LinkedIn", "https://www.linkedin.com/in/fanamby-randri/"], ["GovStack", "https://www.govstack.global/"]].map(([l, h]) => (
              <li key={l}><a href={h} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-background decoration-background/40">{l}<ArrowUpRight className="size-3.5" /></a></li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}
