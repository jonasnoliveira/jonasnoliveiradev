import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/types";

export function Stack({ t }: { t: Dictionary["stack"] }) {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="stack-title" index="04" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.groups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-semibold">{group.title}</h3>

                <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-wider text-muted">{t.coreLabel}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {group.core.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-sm font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-wider text-muted">{t.alsoLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{group.also.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
