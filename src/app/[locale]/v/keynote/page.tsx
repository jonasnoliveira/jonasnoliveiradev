import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { VersionSwitcher } from "@/components/versions/version-switcher";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { profile } from "@/lib/site";
import "./keynote.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--kn-display",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--kn-mono",
  display: "swap",
});

export const metadata: Metadata = { robots: { index: false, follow: false } };

type Copy = Record<
  | "titleA"
  | "titleB"
  | "titleC"
  | "scroll"
  | "costLabel"
  | "costBefore"
  | "costAfter"
  | "costCaption"
  | "perMonth"
  | "deployLabel"
  | "deployCaption"
  | "swapLabel"
  | "swapOld"
  | "swapNew"
  | "swapCaption"
  | "intLabel"
  | "intWord"
  | "intCaption"
  | "scopeLabel"
  | "scopeTitle"
  | "scopeText"
  | "casesLabel"
  | "casesTitle"
  | "careerLabel"
  | "closeTitle"
  | "closeText"
  | "slide",
  string
> & { scope: { value: string; label: string }[] };

/** Same facts as the dictionary and the CV, laid out as slides. */
const copy: Record<Locale, Copy> = {
  pt: {
    titleA: "Eu transformo",
    titleB: "semanas",
    titleC: "em minutos.",
    scroll: "Role para ver os números",
    costLabel: "Custo de infraestrutura",
    costBefore: "R$ 25 mil",
    costAfter: "R$ 4 mil",
    perMonth: "por mês",
    costCaption:
      "Migrei os sistemas da Azure para servidores Linux em provedor nacional.",
    deployLabel: "Tempo de deploy",
    deployCaption: "CI/CD com GitHub Actions implantado do zero.",
    swapLabel: "ORION · ~5 mil solicitações por mês",
    swapOld: "semanas",
    swapNew: "minutos",
    swapCaption:
      "Processos que corriam em papel, planilhas e e-mail viraram uma plataforma usada por ~650 pessoas.",
    intLabel: "ERP TOTVS Protheus",
    intWord: "integrações",
    intCaption: "Sem redigitação: ~2 h por dia de trabalho manual eliminadas.",
    scopeLabel: "Escopo",
    scopeTitle: "Do zero.",
    scopeText:
      "Estruturei as áreas de desenvolvimento de software e de engenharia de dados do Grupo Minas Verde (John Deere).",
    scope: [
      { value: "9", label: "empresas" },
      { value: "48", label: "filiais" },
      { value: "~650", label: "colaboradores" },
    ],
    casesLabel: "Em produção",
    casesTitle: "Quatro sistemas que mudaram a rotina de uma operação inteira.",
    careerLabel: "Desde 2021",
    closeTitle: "Próximo slide: o seu time.",
    closeText: "Aberto a oportunidades remotas. Respondo rápido.",
    slide: "Slide",
  },
  en: {
    titleA: "I turn",
    titleB: "weeks",
    titleC: "into minutes.",
    scroll: "Scroll for the numbers",
    costLabel: "Infrastructure cost",
    costBefore: "R$25k",
    costAfter: "R$4k",
    perMonth: "per month",
    costCaption:
      "Moved the systems from Azure to Linux servers at a Brazilian provider.",
    deployLabel: "Deploy time",
    deployCaption: "CI/CD with GitHub Actions, built from scratch.",
    swapLabel: "ORION · ~5k requests a month",
    swapOld: "weeks",
    swapNew: "minutes",
    swapCaption:
      "Processes that ran on paper, spreadsheets and email became one platform used by ~650 people.",
    intLabel: "TOTVS Protheus ERP",
    intWord: "integrations",
    intCaption: "No more re-keying: ~2 hours a day of manual work removed.",
    scopeLabel: "Scope",
    scopeTitle: "From scratch.",
    scopeText:
      "Built the software development and data engineering teams at Minas Verde Group (John Deere).",
    scope: [
      { value: "9", label: "companies" },
      { value: "48", label: "branches" },
      { value: "~650", label: "employees" },
    ],
    casesLabel: "In production",
    casesTitle: "Four systems that changed how a whole operation works.",
    careerLabel: "Since 2021",
    closeTitle: "Next slide: your team.",
    closeText: "Open to remote opportunities. I reply fast.",
    slide: "Slide",
  },
};

const INTEGRATIONS = 22;

export default async function KeynotePage({
  params,
}: PageProps<"/[locale]/v/keynote">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const c = copy[locale];
  let n = 0;
  const no = () => String(++n).padStart(2, "0");

  return (
    <div className={`kn ${display.variable} ${mono.variable}`}>
      <a href="#main" className="kn-skip">
        {t.a11y.skipToContent}
      </a>

      <header className="kn-topbar">
        <a href="#main" className="kn-id">
          {profile.name}
        </a>
        <div className="kn-controls">
          <LanguageSwitch current={locale} label={t.a11y.switchLanguage} />
          <ThemeToggle label={t.a11y.toggleTheme} />
        </div>
      </header>

      <main id="main">
        <section className="kn-slide kn-hero" aria-labelledby="kn-title">
          <p className="kn-kicker">
            <span className="kn-live" aria-hidden="true" />
            {t.hero.availability}
          </p>
          <h1 id="kn-title">
            {c.titleA} <s>{c.titleB}</s> <mark>{c.titleC}</mark>
          </h1>
          <p className="kn-lead">{t.hero.lead}</p>
          <p className="kn-ctas">
            <a className="kn-btn kn-btn-hl" href={`mailto:${profile.email}`}>
              {t.hero.primaryCta}
            </a>
            <a className="kn-btn" href={profile.cvPdf[locale]} download>
              {t.hero.downloadCv}
            </a>
          </p>
          <p className="kn-scroll" aria-hidden="true">
            ↓ {c.scroll}
          </p>
        </section>

        <Slide no={no()} label={c.costLabel} slide={c.slide}>
          <p className="kn-big">
            <span className="kn-hl">−84%</span>
          </p>
          <div
            className="kn-bars"
            role="img"
            aria-label={`${c.costBefore} → ${c.costAfter} ${c.perMonth}`}
          >
            <div className="kn-bar-row">
              <span className="kn-bar-label">{c.costBefore}</span>
              <span className="kn-bar kn-bar-old" />
            </div>
            <div className="kn-bar-row">
              <span className="kn-bar-label">{c.costAfter}</span>
              <span
                className="kn-bar kn-bar-new kn-shrink"
                style={{ "--to": "16%" } as CSSProperties}
              />
            </div>
            <p className="kn-unit">{c.perMonth}</p>
          </div>
          <p className="kn-caption">{c.costCaption}</p>
        </Slide>

        <Slide no={no()} label={c.deployLabel} slide={c.slide}>
          <p className="kn-big">
            <s>16</s> <span className="kn-hl">2–3</span> <small>min</small>
          </p>
          <div className="kn-track" aria-hidden="true">
            <span
              className="kn-track-fill kn-shrink"
              style={{ "--to": "16%" } as CSSProperties}
            />
          </div>
          <p className="kn-caption">{c.deployCaption}</p>
        </Slide>

        <Slide no={no()} label={c.swapLabel} slide={c.slide}>
          <p className="kn-swap">
            <span className="kn-swap-old">{c.swapOld}</span>
            <span className="kn-arrow" aria-hidden="true">
              →
            </span>
            <span className="kn-swap-new">
              <span className="kn-hl">{c.swapNew}</span>
            </span>
          </p>
          <p className="kn-caption">{c.swapCaption}</p>
        </Slide>

        <Slide no={no()} label={c.intLabel} slide={c.slide}>
          <p className="kn-big">
            <span className="kn-hl">{INTEGRATIONS}</span>{" "}
            <small>{c.intWord}</small>
          </p>
          <ul className="kn-dots" aria-hidden="true">
            {Array.from({ length: INTEGRATIONS }, (_, i) => (
              <li key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </ul>
          <p className="kn-caption">{c.intCaption}</p>
        </Slide>

        <Slide no={no()} label={c.scopeLabel} slide={c.slide}>
          <p className="kn-big">{c.scopeTitle}</p>
          <p className="kn-caption kn-caption-lg">{c.scopeText}</p>
          <dl className="kn-scope">
            {c.scope.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Slide>

        <section className="kn-slide kn-cases" aria-labelledby="kn-cases-h">
          <SlideHead no={no()} label={c.casesLabel} slide={c.slide} />
          <h2 id="kn-cases-h" className="kn-h2">
            {c.casesTitle}
          </h2>
          <p className="kn-note">{t.projects.privateNote}</p>
          <ol className="kn-case-grid">
            {t.projects.items.map((p) => (
              <li key={p.id} className="kn-case">
                <p className="kn-case-tag">{p.tag}</p>
                <h3>{p.name}</h3>
                <p className="kn-case-result">{p.results[0]}</p>
                <p className="kn-case-problem">{p.problem}</p>
                <ul className="kn-case-more">
                  {p.results.slice(1).map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <p className="kn-case-stack">{p.stack.join(" / ")}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="kn-slide kn-career" aria-labelledby="kn-career-h">
          <SlideHead no={no()} label={c.careerLabel} slide={c.slide} />
          <h2 id="kn-career-h" className="kn-h2">
            {t.experience.title}
          </h2>
          <ol className="kn-timeline">
            {t.experience.jobs.map((j) => (
              <li key={j.company}>
                <p className="kn-period">{j.period}</p>
                <h3>{j.company}</h3>
                <p className="kn-role">{j.role}</p>
                <p>{j.summary}</p>
              </li>
            ))}
            {t.experience.education.map((e) => (
              <li key={e.title} className="kn-edu">
                <p className="kn-period">{e.period}</p>
                <h3>{e.institution}</h3>
                <p>{e.title}</p>
              </li>
            ))}
          </ol>
          <p className="kn-stackline">
            {t.stack.groups.flatMap((g) => g.core).join(" · ")}
          </p>
        </section>

        <section className="kn-slide kn-close" aria-labelledby="kn-close-h">
          <SlideHead no={no()} label={t.contact.kicker} slide={c.slide} />
          <h2 id="kn-close-h" className="kn-big">
            {c.closeTitle}
          </h2>
          <p className="kn-caption kn-caption-lg">{c.closeText}</p>
          <p className="kn-ctas">
            <a
              className="kn-btn kn-btn-hl kn-btn-xl"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </p>
          <p className="kn-links">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.contact.channels.whatsapp} ↗
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href={profile.cvPdf.pt} download>
              CV PT (PDF)
            </a>
            <a href={profile.cvPdf.en} download>
              Résumé EN (PDF)
            </a>
          </p>
          <p className="kn-foot">
            © {new Date().getFullYear()} {profile.name} · {t.footer.builtWith}
          </p>
        </section>
      </main>

      <VersionSwitcher locale={locale} active="keynote" />
    </div>
  );
}

function SlideHead({
  no,
  label,
  slide,
}: {
  no: string;
  label: string;
  slide: string;
}) {
  return (
    <p className="kn-slide-head">
      <span>
        <span className="sr-only">{slide} </span>
        {no}
      </span>
      <span>{label}</span>
    </p>
  );
}

function Slide({
  no,
  label,
  slide,
  children,
}: {
  no: string;
  label: string;
  slide: string;
  children: React.ReactNode;
}) {
  const id = `kn-s${no}`;
  return (
    <section className="kn-slide kn-stat" aria-labelledby={id}>
      <p className="kn-slide-head" id={id}>
        <span>
          <span className="sr-only">{slide} </span>
          {no}
        </span>
        <span>{label}</span>
      </p>
      {children}
    </section>
  );
}
