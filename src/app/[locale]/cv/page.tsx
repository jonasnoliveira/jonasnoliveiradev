import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { LanguageSwitch } from "@/components/language-switch";
import { PrintButton } from "@/components/print-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { profile } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/cv">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "/cv", title: t.meta.cvTitle, description: t.meta.cvDescription });
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="break-inside-avoid-page">
      <h2 className="mb-3 border-b border-border pb-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function CvPage({ params }: PageProps<"/[locale]/cv">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [current, ...previous] = t.experience.jobs;

  return (
    <div className="min-h-screen bg-background print:bg-white">
      <div className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-5">
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" /> <span className="hidden sm:inline">{t.cv.back}</span>
            <span className="sr-only sm:hidden">{t.cv.back}</span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitch current={locale} label={t.a11y.switchLanguage} />
            <ThemeToggle label={t.a11y.toggleTheme} />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href={profile.cvPdf[locale]} download>
                <Download /> {t.cv.downloadPdf}
              </a>
            </Button>
            <PrintButton label={t.cv.print} />
          </div>
        </div>
      </div>

      <main id="main" className="mx-auto max-w-4xl px-5 py-10 print:max-w-none print:p-0">
        <article className="rounded-2xl border border-border bg-surface p-8 text-[0.95rem] leading-relaxed md:p-12 print:rounded-none print:border-0 print:p-0 print:text-[10.5pt]">
          <header className="border-b border-border pb-6">
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl print:text-[22pt]">{profile.name}</h1>
            <p className="mt-1 text-lg text-primary print:text-[12pt]">{t.experience.jobs[0]?.role}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted print:text-[9pt]">
              <li>{t.cv.location}</li>
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-primary">{profile.email}</a>
              </li>
              <li>{profile.phoneDisplay}</li>
              <li>
                <a href={profile.linkedinUrl} className="hover:text-primary">{profile.linkedinHandle}</a>
              </li>
              <li>
                <a href={profile.githubUrl} className="hover:text-primary">{profile.githubHandle}</a>
              </li>
              <li>{profile.website}</li>
            </ul>
          </header>

          <div className="mt-8 space-y-8 print:mt-5 print:space-y-5">
            <CvSection title={t.cv.summaryTitle}>
              <p className="text-pretty">{t.cv.summary}</p>
            </CvSection>

            <CvSection title={t.cv.resultsTitle}>
              <ul className="list-disc space-y-1 pl-5 marker:text-primary">
                {t.cv.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </CvSection>

            <CvSection title={t.cv.experienceTitle}>
              {current ? (
                <div className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">
                      {current.role} · {current.company}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {current.period} · {current.location}
                    </span>
                  </div>
                  <p className="mt-1 text-muted">{current.summary}</p>
                  <ul className="mt-3 space-y-2.5">
                    {t.projects.items.map((p) => (
                      <li key={p.id} className="break-inside-avoid">
                        <p>
                          <strong>{p.name}</strong> <span className="text-muted">({p.tag})</span>: {p.results.join("; ")}.
                        </p>
                        <p className="text-sm text-muted print:text-[9pt]">{p.stack.join(", ")}</p>
                      </li>
                    ))}
                    {current.highlights.slice(1).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-5 space-y-4">
                {previous.map((job) => (
                  <div key={job.company} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">
                        {job.role} · {job.company}
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {job.period} · {job.location}
                      </span>
                    </div>
                    <p className="text-muted">
                      {job.summary} {job.highlights.join(" ")}
                    </p>
                    <p className="text-sm text-muted print:text-[9pt]">{job.stack.join(", ")}</p>
                  </div>
                ))}
              </div>
            </CvSection>

            <div className="grid gap-8 md:grid-cols-2 print:grid-cols-2 print:gap-6">
              <CvSection title={t.cv.educationTitle}>
                <ul className="space-y-2">
                  {t.experience.education.map((e) => (
                    <li key={e.title}>
                      <p className="font-medium">{e.title}</p>
                      <p className="text-sm text-muted">
                        {e.institution} · {e.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </CvSection>
              <CvSection title={t.cv.languagesTitle}>
                <ul className="space-y-1">
                  {t.cv.languages.map((l) => (
                    <li key={l.name}>
                      <span className="font-medium">{l.name}</span> <span className="text-muted">· {l.level}</span>
                    </li>
                  ))}
                </ul>
              </CvSection>
            </div>

            <CvSection title={t.cv.skillsTitle}>
              <dl className="space-y-1.5">
                {t.stack.groups.map((g) => (
                  <div key={g.title} className="grid gap-x-3 sm:grid-cols-[11rem_1fr] print:grid-cols-[9rem_1fr]">
                    <dt className="font-medium">{g.title}</dt>
                    <dd className="text-muted">{[...g.core, ...g.also].join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </CvSection>
          </div>
        </article>
      </main>
    </div>
  );
}
