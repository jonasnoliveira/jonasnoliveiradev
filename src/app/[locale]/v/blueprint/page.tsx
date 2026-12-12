import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { VersionSwitcher } from "@/components/versions/version-switcher";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { profile } from "@/lib/site";
import "./blueprint.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--bp-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--bp-mono",
  display: "swap",
});

export const metadata: Metadata = { robots: { index: false, follow: false } };

type Diff = { key: string; before: string; after: string; note: string };

/** The three headline numbers written as before/after diffs. Same facts as hero.metrics. */
const copy: Record<
  Locale,
  {
    diffTitle: string;
    diffs: Diff[];
    production: string;
    log: string;
    readme: string;
    contactCmd: string;
    cvCmd: string;
  }
> = {
  pt: {
    diffTitle: "antes → depois",
    diffs: [
      {
        key: "custo de infraestrutura",
        before: "~R$ 25 mil/mês",
        after: "~R$ 4 mil/mês",
        note: "−84%",
      },
      {
        key: "tempo de deploy",
        before: "~16 min",
        after: "2–3 min",
        note: "CI/CD do zero",
      },
      {
        key: "5 mil solicitações/mês",
        before: "semanas",
        after: "minutos",
        note: "ORION",
      },
    ],
    production: "em produção",
    log: "histórico",
    readme: "LEIAME",
    contactCmd: "escrever",
    cvCmd: "baixar",
  },
  en: {
    diffTitle: "before → after",
    diffs: [
      {
        key: "infrastructure cost",
        before: "~R$25k/month",
        after: "~R$4k/month",
        note: "−84%",
      },
      {
        key: "deploy time",
        before: "~16 min",
        after: "2–3 min",
        note: "CI/CD from scratch",
      },
      {
        key: "5k requests/month",
        before: "weeks",
        after: "minutes",
        note: "ORION",
      },
    ],
    production: "in production",
    log: "history",
    readme: "README",
    contactCmd: "write",
    cvCmd: "download",
  },
};

export default async function BlueprintPage({
  params,
}: PageProps<"/[locale]/v/blueprint">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const c = copy[locale];
  const nav = [
    ["about", t.nav.about],
    ["cases", t.nav.projects],
    ["log", t.nav.experience],
    ["stack", t.nav.stack],
    ["contact", t.nav.contact],
  ] as const;

  return (
    <div className={`bp ${sans.variable} ${mono.variable}`}>
      <a href="#main" className="bp-skip">
        {t.a11y.skipToContent}
      </a>

      <header className="bp-bar">
        <div className="bp-wrap bp-bar-inner">
          <a href="#main" className="bp-id">
            jonas<span>.</span>oliveira
          </a>
          <nav aria-label={t.a11y.mainNav} className="bp-nav">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                <span aria-hidden="true">/</span>
                {label.toLowerCase()}
              </a>
            ))}
          </nav>
          <div className="bp-controls">
            <LanguageSwitch current={locale} label={t.a11y.switchLanguage} />
            <ThemeToggle label={t.a11y.toggleTheme} />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="bp-wrap bp-hero" aria-labelledby="bp-title">
          <p className="bp-status">
            <span className="bp-dot" aria-hidden="true" />
            {t.hero.availability}
          </p>
          <p className="bp-eyebrow">{t.hero.eyebrow}</p>
          <h1 id="bp-title">{t.hero.title}</h1>
          <p className="bp-lead">{t.hero.lead}</p>
          <p className="bp-ctas">
            <a className="bp-btn bp-btn-solid" href={`mailto:${profile.email}`}>
              {t.hero.primaryCta}
            </a>
            <a className="bp-btn" href={profile.cvPdf[locale]} download>
              {t.hero.downloadCv}
            </a>
            <a
              className="bp-btn"
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>

          <figure className="bp-diff" aria-labelledby="bp-diff-title">
            <figcaption id="bp-diff-title" className="bp-panel-title">
              <span>impact.diff</span>
              <span>{c.diffTitle}</span>
            </figcaption>
            <dl>
              {c.diffs.map((d) => (
                <div key={d.key} className="bp-diff-row">
                  <dt>{d.key}</dt>
                  <dd className="bp-del">
                    <span aria-hidden="true">−</span> {d.before}
                  </dd>
                  <dd className="bp-add">
                    <span aria-hidden="true">+</span> {d.after}
                  </dd>
                  <dd className="bp-note">{d.note}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </section>

        <section
          id="about"
          className="bp-wrap bp-section"
          aria-labelledby="about-h"
        >
          <Heading
            path="about"
            kicker={t.about.kicker}
            id="about-h"
            title={t.about.title}
          />
          <div className="bp-about">
            <div className="bp-panel">
              <p className="bp-panel-title">
                <span>{c.readme}.md</span>
              </p>
              <div className="bp-panel-body bp-prose">
                {t.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <dl className="bp-kv">
              {t.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label.toLowerCase()}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="cases"
          className="bp-wrap bp-section"
          aria-labelledby="cases-h"
        >
          <Heading
            path="cases"
            kicker={t.projects.kicker}
            id="cases-h"
            title={t.projects.title}
          />
          <p className="bp-sub">{t.projects.subtitle}</p>
          <p className="bp-sub bp-small">{t.projects.privateNote}</p>
          <div className="bp-cases">
            {t.projects.items.map((p) => (
              <article
                key={p.id}
                className="bp-panel bp-case"
                aria-labelledby={`case-${p.id}`}
              >
                <header className="bp-panel-title">
                  <span>{p.id}/</span>
                  <span className="bp-prod">
                    <span className="bp-dot" aria-hidden="true" />
                    {c.production}
                  </span>
                </header>
                <div className="bp-panel-body">
                  <p className="bp-tag">{p.tag}</p>
                  <h3 id={`case-${p.id}`}>{p.name}</h3>
                  <h4 className="bp-label">
                    # {t.projects.labels.problem.toLowerCase()}
                  </h4>
                  <p className="bp-problem">{p.problem}</p>
                  <h4 className="bp-label">
                    # {t.projects.labels.actions.toLowerCase()}
                  </h4>
                  <ul className="bp-actions">
                    {p.actions.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <h4 className="bp-label">
                    # {t.projects.labels.results.toLowerCase()}
                  </h4>
                  <ul className="bp-results">
                    {p.results.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <ul className="bp-tags" aria-label={t.projects.labels.stack}>
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="log"
          className="bp-wrap bp-section"
          aria-labelledby="log-h"
        >
          <Heading
            path={c.log}
            kicker={t.experience.kicker}
            id="log-h"
            title={t.experience.title}
          />
          <ol className="bp-log">
            {t.experience.jobs.map((j, i) => (
              <li key={j.company} className={i === 0 ? "bp-head" : undefined}>
                <p className="bp-log-meta">
                  <span>{j.period}</span>
                  <span>{j.location}</span>
                </p>
                <h3>
                  {j.company} <span>— {j.role}</span>
                </h3>
                <p>{j.summary}</p>
                {j.highlights.length > 0 ? (
                  <ul>
                    {j.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                ) : null}
                <p className="bp-log-stack">{j.stack.join(" · ")}</p>
              </li>
            ))}
          </ol>
          <h3 className="bp-label bp-edu-title">
            # {t.experience.educationTitle.toLowerCase()}
          </h3>
          <ul className="bp-edu">
            {t.experience.education.map((e) => (
              <li key={e.title}>
                <span>{e.title}</span>
                <span>
                  {e.institution} · {e.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="stack"
          className="bp-wrap bp-section"
          aria-labelledby="stack-h"
        >
          <Heading
            path="stack"
            kicker={t.stack.kicker}
            id="stack-h"
            title={t.stack.title}
          />
          <p className="bp-sub">{t.stack.subtitle}</p>
          <div className="bp-panel">
            <p className="bp-panel-title">
              <span>stack.yml</span>
            </p>
            <div className="bp-panel-body bp-yaml">
              {t.stack.groups.map((g) => (
                <div key={g.title} className="bp-yaml-group">
                  <h3>
                    <span className="bp-key">{g.title}</span>:
                  </h3>
                  <p>
                    <span className="bp-key2">{t.stack.coreLabel}</span>:{" "}
                    <span className="bp-core">{g.core.join(", ")}</span>
                  </p>
                  <p>
                    <span className="bp-key2">{t.stack.alsoLabel}</span>:{" "}
                    <span className="bp-also">{g.also.join(", ")}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="bp-wrap bp-section"
          aria-labelledby="contact-h"
        >
          <Heading
            path="contact"
            kicker={t.contact.kicker}
            id="contact-h"
            title={t.contact.title}
          />
          <p className="bp-sub">{t.contact.subtitle}</p>
          <ul className="bp-term">
            <Cmd
              cmd={c.contactCmd}
              label={t.contact.channels.email}
              href={`mailto:${profile.email}`}
              value={profile.email}
            />
            <Cmd
              cmd="open"
              label={t.contact.channels.linkedin}
              href={profile.linkedinUrl}
              value={profile.linkedinHandle}
              external
            />
            <Cmd
              cmd="open"
              label={t.contact.channels.github}
              href={profile.githubUrl}
              value={profile.githubHandle}
              external
            />
            <Cmd
              cmd="open"
              label={t.contact.channels.whatsapp}
              href={profile.whatsappUrl}
              value={profile.phoneDisplay}
              external
            />
            <Cmd
              cmd={c.cvCmd}
              label="PDF"
              href={profile.cvPdf.pt}
              value="jonas-oliveira-cv-pt.pdf"
              download
            />
            <Cmd
              cmd={c.cvCmd}
              label="PDF"
              href={profile.cvPdf.en}
              value="jonas-oliveira-resume-en.pdf"
              download
            />
          </ul>
        </section>
      </main>

      <footer className="bp-wrap bp-footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · {t.footer.builtWith}
        </p>
      </footer>

      <VersionSwitcher locale={locale} active="blueprint" />
    </div>
  );
}

function Heading({
  path,
  kicker,
  id,
  title,
}: {
  path: string;
  kicker: string;
  id: string;
  title: string;
}) {
  return (
    <div className="bp-heading">
      <p className="bp-path">
        ~/{path} <span>· {kicker}</span>
      </p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function Cmd({
  cmd,
  label,
  href,
  value,
  external,
  download,
}: {
  cmd: string;
  label: string;
  href: string;
  value: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <li>
      <span className="bp-prompt" aria-hidden="true">
        $ {cmd}
      </span>
      <span className="sr-only">{label}: </span>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: true } : {})}
      >
        {value}
      </a>
      <span className="bp-comment" aria-hidden="true">
        # {label}
      </span>
    </li>
  );
}
