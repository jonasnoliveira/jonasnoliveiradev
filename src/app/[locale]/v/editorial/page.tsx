import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { VersionSwitcher } from "@/components/versions/version-switcher";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { profile } from "@/lib/site";
import "./editorial.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--ed-serif",
  axes: ["opsz"],
  display: "swap",
});
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--ed-sans",
  display: "swap",
});

export const metadata: Metadata = { robots: { index: false, follow: false } };

type Copy = Record<
  | "folio"
  | "since"
  | "contents"
  | "writeEmail"
  | "cvPt"
  | "cvEn"
  | "note"
  | "chapter"
  | "period"
  | "colophon",
  string
>;

const copy: Record<Locale, Copy> = {
  pt: {
    folio: "Portfólio",
    since: "Desde 2021",
    contents: "Sumário",
    writeEmail: "Escrever um e-mail",
    cvPt: "Currículo em português",
    cvEn: "Résumé in English",
    note: "Nota",
    chapter: "Case",
    period: "Período",
    colophon: "Colofão",
  },
  en: {
    folio: "Portfolio",
    since: "Since 2021",
    contents: "Contents",
    writeEmail: "Write an email",
    cvPt: "Currículo em português",
    cvEn: "Résumé in English",
    note: "Note",
    chapter: "Case",
    period: "Period",
    colophon: "Colophon",
  },
};

/** Puts the last word of a headline in italics: the payoff ("minutos", "minutes"). */
function Headline({ text }: { text: string }) {
  const cut = text.trimEnd().lastIndexOf(" ");
  return (
    <>
      {text.slice(0, cut + 1)}
      <em>{text.slice(cut + 1)}</em>
    </>
  );
}

export default async function EditorialPage({
  params,
}: PageProps<"/[locale]/v/editorial">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const c = copy[locale];
  const sections = [
    ["about", t.nav.about],
    ["cases", t.nav.projects],
    ["trajectory", t.nav.experience],
    ["index", t.nav.stack],
    ["contact", t.nav.contact],
  ] as const;

  return (
    <div className={`ed ${serif.variable} ${sans.variable}`}>
      <a href="#main" className="ed-skip">
        {t.a11y.skipToContent}
      </a>

      <header className="ed-mast">
        <div className="ed-wrap ed-mast-top">
          <span>{c.folio}</span>
          <span className="ed-avail">{t.hero.availability}</span>
          <div className="ed-controls">
            <LanguageSwitch current={locale} label={t.a11y.switchLanguage} />
            <ThemeToggle label={t.a11y.toggleTheme} />
          </div>
        </div>
        <div className="ed-wrap">
          <p className="ed-name">{profile.name}</p>
          <div className="ed-mast-rule" />
          <p className="ed-mast-line">
            <span>{t.hero.eyebrow}</span>
            <span>{c.since}</span>
          </p>
        </div>
      </header>

      <main id="main">
        <section className="ed-wrap ed-hero" aria-labelledby="ed-title">
          <h1 id="ed-title" className="ed-title">
            <Headline text={t.hero.title} />
          </h1>
          <div className="ed-hero-body">
            <p className="ed-lead">{t.hero.lead}</p>
            <nav className="ed-contents" aria-label={c.contents}>
              <p className="ed-label">{c.contents}</p>
              <ol>
                {sections.map(([id, label], i) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <span>{label}</span>
                      <span className="ed-leader" aria-hidden="true" />
                      <span className="ed-num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <p className="ed-ctas">
            <a href={`mailto:${profile.email}`} className="ed-cta-main">
              {c.writeEmail} <span aria-hidden="true">→</span>
            </a>
            <a href={profile.cvPdf[locale]} download>
              {t.hero.downloadCv}
            </a>
            <a
              href={profile.linkedinUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </p>

          <dl className="ed-figures">
            {t.hero.metrics.map((m, i) => (
              <div key={m.label}>
                <dt>
                  {m.label}
                  <sup>{i + 1}</sup>
                </dt>
                <dd className="ed-figure">{m.value}</dd>
                <dd className="ed-footnote">
                  <sup>{i + 1}</sup> {m.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="about"
          className="ed-wrap ed-section"
          aria-labelledby="about-h"
        >
          <SectionHead
            num="01"
            kicker={t.about.kicker}
            id="about-h"
            title={t.about.title}
          />
          <div className="ed-about">
            <div className="ed-columns">
              {t.about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl className="ed-facts">
              {t.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="cases"
          className="ed-wrap ed-section"
          aria-labelledby="cases-h"
        >
          <SectionHead
            num="02"
            kicker={t.projects.kicker}
            id="cases-h"
            title={t.projects.title}
          />
          <p className="ed-standfirst">{t.projects.subtitle}</p>
          <p className="ed-note">
            <span className="ed-label">{c.note}</span> {t.projects.privateNote}
          </p>

          {t.projects.items.map((p, i) => (
            <article
              key={p.id}
              className="ed-case"
              aria-labelledby={`case-${p.id}`}
            >
              <header className="ed-case-head">
                <span className="ed-case-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="ed-label">
                    {c.chapter} · {p.tag}
                  </p>
                  <h3 id={`case-${p.id}`}>{p.name}</h3>
                </div>
              </header>
              <blockquote className="ed-pull">
                <p>{p.problem}</p>
              </blockquote>
              <div className="ed-case-body">
                <div>
                  <h4 className="ed-label">{t.projects.labels.actions}</h4>
                  <ol className="ed-steps">
                    {p.actions.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="ed-label">{t.projects.labels.results}</h4>
                  <ul className="ed-results">
                    {p.results.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="ed-stack">
                <span className="ed-label">{t.projects.labels.stack}</span>{" "}
                {p.stack.join(", ")}
              </p>
            </article>
          ))}
        </section>

        <section
          id="trajectory"
          className="ed-wrap ed-section"
          aria-labelledby="trajectory-h"
        >
          <SectionHead
            num="03"
            kicker={t.experience.kicker}
            id="trajectory-h"
            title={t.experience.title}
          />
          <ol className="ed-jobs">
            {t.experience.jobs.map((j) => (
              <li key={j.company}>
                <p className="ed-job-period">
                  <span className="sr-only">{c.period}: </span>
                  {j.period}
                </p>
                <div>
                  <h3>
                    {j.company} <span>· {j.role}</span>
                  </h3>
                  <p className="ed-job-loc">{j.location}</p>
                  <p>{j.summary}</p>
                  {j.highlights.length > 0 ? (
                    <ul>
                      {j.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <h3 className="ed-label ed-edu-title">
            {t.experience.educationTitle}
          </h3>
          <ul className="ed-edu">
            {t.experience.education.map((e) => (
              <li key={e.title}>
                <span>{e.title}</span>
                <span className="ed-leader" aria-hidden="true" />
                <span>
                  {e.institution}, {e.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="index"
          className="ed-wrap ed-section"
          aria-labelledby="index-h"
        >
          <SectionHead
            num="04"
            kicker={t.stack.kicker}
            id="index-h"
            title={t.stack.title}
          />
          <p className="ed-standfirst">
            {t.stack.subtitle} <strong>{t.stack.coreLabel}</strong> ·{" "}
            {t.stack.alsoLabel}
          </p>
          <div className="ed-index">
            {t.stack.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <p>
                  {g.core.map((s) => (
                    <strong key={s}>{s}</strong>
                  ))}
                  {g.also.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="ed-wrap ed-section ed-contact"
          aria-labelledby="contact-h"
        >
          <SectionHead
            num="05"
            kicker={t.contact.kicker}
            id="contact-h"
            title={t.contact.title}
          />
          <p className="ed-standfirst">{t.contact.subtitle}</p>
          <ul className="ed-channels">
            <Channel
              label={t.contact.channels.email}
              href={`mailto:${profile.email}`}
              value={profile.email}
            />
            <Channel
              label={t.contact.channels.linkedin}
              href={profile.linkedinUrl}
              value={profile.linkedinHandle}
              external
            />
            <Channel
              label={t.contact.channels.github}
              href={profile.githubUrl}
              value={profile.githubHandle}
              external
            />
            <Channel
              label={t.contact.channels.whatsapp}
              href={profile.whatsappUrl}
              value={profile.phoneDisplay}
              external
            />
            <Channel
              label="PDF"
              href={profile.cvPdf.pt}
              value={c.cvPt}
              download
            />
            <Channel
              label="PDF"
              href={profile.cvPdf.en}
              value={c.cvEn}
              download
            />
          </ul>
        </section>
      </main>

      <footer className="ed-wrap ed-footer">
        <p>
          <span className="ed-label">{c.colophon}</span> ©{" "}
          {new Date().getFullYear()} {profile.name}. {t.footer.builtWith}
        </p>
      </footer>

      <VersionSwitcher locale={locale} active="editorial" />
    </div>
  );
}

function SectionHead({
  num,
  kicker,
  id,
  title,
}: {
  num: string;
  kicker: string;
  id: string;
  title: string;
}) {
  return (
    <div className="ed-head">
      <p className="ed-label">
        <span className="ed-num">{num}</span> {kicker}
      </p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function Channel({
  label,
  href,
  value,
  external,
  download,
}: {
  label: string;
  href: string;
  value: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <li>
      <span className="ed-label">{label}</span>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: true } : {})}
      >
        {value}
      </a>
    </li>
  );
}
