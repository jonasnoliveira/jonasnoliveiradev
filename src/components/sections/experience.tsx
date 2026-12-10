import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/i18n/types";

export function Experience({ t }: { t: Dictionary["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="experience-title" index="03" kicker={t.kicker} title={t.title} />

        <ol className="relative border-l border-border md:ml-48">
          {t.jobs.map((job, i) => (
            <li key={job.company} className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ring-4 ring-background ${i === 0 ? "bg-primary" : "bg-muted/60"}`}
              />
              <Reveal className="relative">
                <p className="font-mono text-xs text-muted md:absolute md:top-1 md:-left-48 md:w-36 md:text-right">
                  {job.period}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight md:mt-0">
                  {job.role} <span className="text-muted">·</span> <span className="text-primary">{job.company}</span>
                </h3>
                <p className="mt-0.5 text-sm text-muted">{job.location}</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-pretty">{job.summary}</p>
                {job.highlights.length > 0 ? (
                  <ul className="mt-3 max-w-3xl space-y-1.5 leading-relaxed text-muted">
                    {job.highlights.map((h) => (
                      <li key={h} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-muted">
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <li key={s}>
                      <Badge>{s}</Badge>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16 md:ml-48">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{t.educationTitle}</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {t.education.map((e) => (
              <li key={e.title} className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-medium">{e.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {e.institution} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
