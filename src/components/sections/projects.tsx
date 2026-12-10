import { Check, Lock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/i18n/types";

export function Projects({ t }: { t: Dictionary["projects"] }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="projects-title" index="02" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

        <div className="space-y-6">
          {t.items.map((item, i) => (
            <Reveal key={item.id}>
              <article
                aria-labelledby={`case-${item.id}`}
                className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40 md:p-8"
              >
                <header className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{item.tag}</p>
                    <h3 id={`case-${item.id}`} className="mt-1 text-2xl font-semibold tracking-tight">
                      {item.name}
                    </h3>
                  </div>
                  <span aria-hidden="true" className="font-mono text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </header>

                <div className="mt-6 grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-muted">{t.labels.problem}</h4>
                    <p className="mt-2 leading-relaxed text-pretty">{item.problem}</p>

                    <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-muted">{t.labels.actions}</h4>
                    <ul className="mt-2 space-y-2 leading-relaxed text-muted">
                      {item.actions.map((a) => (
                        <li key={a} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-primary/60">
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-muted">{t.labels.results}</h4>
                    <ul className="mt-2 space-y-2.5">
                      {item.results.map((r) => (
                        <li key={r} className="flex gap-2.5 font-medium">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-muted">{t.labels.stack}</h4>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {item.stack.map((s) => (
                        <li key={s}>
                          <Badge>{s}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <Lock aria-hidden="true" className="size-3.5" /> {t.privateNote}
        </p>
      </div>
    </section>
  );
}
