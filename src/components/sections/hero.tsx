import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { profile } from "@/lib/site";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[42rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {t.availability}
        </p>

        <p className="font-mono text-sm text-primary">{t.eyebrow}</p>
        <h1 id="hero-title" className="mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
          {t.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl">{t.lead}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild>
            <a href="#contact">
              {t.primaryCta} <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={profile.cvPdf[locale]} download>
              <Download /> {t.downloadCv}
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
          </Button>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {t.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col bg-surface p-6">
              <dt className="order-2 mt-2 text-sm font-medium text-foreground">{metric.label}</dt>
              <dd className="order-1 font-mono text-3xl font-semibold tracking-tight text-primary md:text-[2rem]">
                {metric.value}
              </dd>
              <dd className="order-3 mt-1 text-sm text-muted">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
