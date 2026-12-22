import { ChevronRight } from "lucide-react"
import { asset, personas } from "@/content"
import { cn } from "@/lib/utils"

/** The six personas as one scene, in the order the process reaches them: Bwalya applies, then each person handles her case. */
export function Storyboard() {
  return (
    <ol
      aria-label="Today's process, person by person"
      className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6 [&::-webkit-scrollbar]:hidden"
    >
      {personas.map((p, i) => (
        <li key={p.name} className="relative w-[230px] shrink-0 snap-start md:w-auto">
          <div className={cn("flex h-full flex-col border bg-card", p.primary ? "border-primary" : "border-border")}>
            <div className="relative">
              <img
                src={asset(`personas/${p.img}.webp`)}
                alt={`Illustration of ${p.name.split(" ")[0]}`}
                width={360}
                height={360}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <span className={cn("absolute top-2 left-2 grid size-7 place-items-center rounded-full font-mono text-xs font-medium", p.primary ? "bg-primary text-primary-foreground" : "bg-background text-foreground")}>
                {i + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3.5">
              <h3 className="text-base leading-tight font-semibold">{p.name.split(" ")[0]}, {p.age}</h3>
              <p className="mt-0.5 mb-2 font-mono text-[11px] leading-snug text-accent-foreground">{p.role}</p>
              <p className="text-[13.5px] leading-snug text-muted-foreground">{p.scene}</p>
            </div>
          </div>
          {i < personas.length - 1 && (
            <span aria-hidden="true" className="absolute top-[22%] -right-3 z-10 hidden size-6 place-items-center rounded-full bg-foreground text-background lg:grid">
              <ChevronRight className="size-3.5" />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
