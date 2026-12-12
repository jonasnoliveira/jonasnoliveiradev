import type { Metadata } from "next";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { VersionSwitcher } from "@/components/versions/version-switcher";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { profile } from "@/lib/site";
import "./case.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--bc-serif",
  display: "swap",
});
const sans = Public_Sans({
  subsets: ["latin"],
  variable: "--bc-sans",
  display: "swap",
});

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** A return row. `ratio` is set only when both sides are numbers (after / before). */
type Row = {
  initiative: string;
  before: string;
  after: string;
  impact: string;
  ratio?: number;
};
type Summary = { value: string; text: string };

type Copy = Record<
  | "memo"
  | "to"
  | "toValue"
  | "from"
  | "subject"
  | "subjectValue"
  | "status"
  | "statusValue"
  | "stamp"
  | "title"
  | "tldr"
  | "scope"
  | "roi"
  | "roiNote"
  | "colInitiative"
  | "colBefore"
  | "colAfter"
  | "colImpact"
  | "evidence"
  | "context"
  | "profileTitle"
  | "jobs"
  | "skills"
  | "next"
  | "step1"
  | "step2"
  | "step3"
  | "footer",
  string
> & { summary: Summary[]; rows: Row[] };

/** Every figure below comes from the dictionary / CV. Nothing is estimated here. */
const copy: Record<Locale, Copy> = {
  pt: {
    memo: "Memorando de contratação",
    to: "Para",
    toValue: "Liderança de Engenharia · RH · Tech Leads",
    from: "De",
    subject: "Assunto",
    subjectValue: "Contratação: Engenheiro de Software Full Stack",
    status: "Parecer",
    statusValue: "Recomendado",
    stamp: "Disponível",
    title: "Por que contratar o Jonas: o caso em uma página.",
    tldr: "Resumo executivo",
    summary: [
      {
        value: "−84%",
        text: "no custo de infraestrutura: de ~R$ 25 mil para ~R$ 4 mil por mês.",
      },
      {
        value: "semanas → minutos",
        text: "em ~5 mil solicitações por mês na plataforma de processos ORION.",
      },
      {
        value: "16 → 2–3 min",
        text: "de deploy, com CI/CD implantado do zero no GitHub Actions.",
      },
      {
        value: "do zero",
        text: "estruturou as áreas de desenvolvimento e de dados de um grupo de 9 empresas.",
      },
    ],
    scope: "Escopo atual: 9 empresas · 48 filiais · ~650 colaboradores",
    roi: "Retorno entregue",
    roiNote:
      "As barras são proporcionais quando os dois lados são números; os demais são mudanças de unidade.",
    colInitiative: "Iniciativa",
    colBefore: "Antes",
    colAfter: "Depois",
    colImpact: "Impacto para o negócio",
    rows: [
      {
        initiative: "Migração de infraestrutura",
        before: "~R$ 25 mil/mês",
        after: "~R$ 4 mil/mês",
        impact: "~84% menos custo de nuvem",
        ratio: 4 / 25,
      },
      {
        initiative: "CI/CD com GitHub Actions",
        before: "~16 min",
        after: "2–3 min",
        impact: "Pipeline de deploy criado do zero",
        ratio: 2.5 / 16,
      },
      {
        initiative: "ORION: solicitações",
        before: "semanas",
        after: "minutos",
        impact: "~5 mil solicitações/mês",
      },
      {
        initiative: "ORION: não conformidades",
        before: "meses",
        after: "até 72 h",
        impact: "Tratadas em até 72 h",
      },
      {
        initiative: "Argos CRM: crédito",
        before: "dias",
        after: "horas",
        impact: "Fluxo automatizado com o ORION",
      },
      {
        initiative: "Dashboards",
        before: "+1 min",
        after: "segundos",
        impact: "Painéis respondendo em segundos",
      },
    ],
    evidence: "Evidências",
    context: "Contexto",
    profileTitle: "Perfil do candidato",
    jobs: "Histórico",
    skills: "Competências",
    next: "Próximos passos",
    step1: "Marcar uma conversa",
    step2: "Ler o currículo completo",
    step3: "Ver perfil e código",
    footer: "Página 1 de 1 · Confidencial: não, pode compartilhar.",
  },
  en: {
    memo: "Hiring memo",
    to: "To",
    toValue: "Engineering leadership · HR · Tech leads",
    from: "From",
    subject: "Subject",
    subjectValue: "Hiring: Full Stack Software Engineer",
    status: "Assessment",
    statusValue: "Recommended",
    stamp: "Available",
    title: "Why hire Jonas: the case on one page.",
    tldr: "Executive summary",
    summary: [
      {
        value: "−84%",
        text: "infrastructure cost: from ~R$25k to ~R$4k per month.",
      },
      {
        value: "weeks → minutes",
        text: "for ~5k requests a month on the ORION process platform.",
      },
      {
        value: "16 → 2–3 min",
        text: "deploy time, with CI/CD built from scratch on GitHub Actions.",
      },
      {
        value: "from scratch",
        text: "built the software and data teams of a 9-company group.",
      },
    ],
    scope: "Current scope: 9 companies · 48 branches · ~650 employees",
    roi: "Return delivered",
    roiNote:
      "Bars are to scale where both sides are numbers; the rest are changes of unit.",
    colInitiative: "Initiative",
    colBefore: "Before",
    colAfter: "After",
    colImpact: "Business impact",
    rows: [
      {
        initiative: "Infrastructure migration",
        before: "~R$25k/month",
        after: "~R$4k/month",
        impact: "~84% lower cloud cost",
        ratio: 4 / 25,
      },
      {
        initiative: "CI/CD with GitHub Actions",
        before: "~16 min",
        after: "2–3 min",
        impact: "Deploy pipeline built from scratch",
        ratio: 2.5 / 16,
      },
      {
        initiative: "ORION: requests",
        before: "weeks",
        after: "minutes",
        impact: "~5k requests/month",
      },
      {
        initiative: "ORION: non-conformities",
        before: "months",
        after: "up to 72 h",
        impact: "Resolved within 72 h",
      },
      {
        initiative: "Argos CRM: credit",
        before: "days",
        after: "hours",
        impact: "Automated flow with ORION",
      },
      {
        initiative: "Dashboards",
        before: "1+ min",
        after: "seconds",
        impact: "Dashboards load in seconds",
      },
    ],
    evidence: "Evidence",
    context: "Context",
    profileTitle: "Candidate profile",
    jobs: "History",
    skills: "Skills",
    next: "Next steps",
    step1: "Book a conversation",
    step2: "Read the full résumé",
    step3: "See profile and code",
    footer: "Page 1 of 1 · Confidential: no, feel free to share.",
  },
};

export default async function CasePage({
  params,
}: PageProps<"/[locale]/v/case">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const c = copy[locale];

  return (
    <div className={`bc ${serif.variable} ${sans.variable}`}>
      <a href="#main" className="bc-skip">
        {t.a11y.skipToContent}
      </a>

      <header className="bc-top">
        <div className="bc-wrap bc-top-inner">
          <p className="bc-mark">
            <span aria-hidden="true">JO</span> {c.memo}
          </p>
          <div className="bc-controls">
            <LanguageSwitch current={locale} label={t.a11y.switchLanguage} />
            <ThemeToggle label={t.a11y.toggleTheme} />
          </div>
        </div>
      </header>

      <main id="main" className="bc-wrap">
        <article className="bc-sheet">
          <section className="bc-cover" aria-labelledby="bc-title">
            <dl className="bc-fields">
              <div>
                <dt>{c.to}</dt>
                <dd>{c.toValue}</dd>
              </div>
              <div>
                <dt>{c.from}</dt>
                <dd>
                  {profile.name} · {t.hero.eyebrow}
                </dd>
              </div>
              <div>
                <dt>{c.subject}</dt>
                <dd>{c.subjectValue}</dd>
              </div>
              <div>
                <dt>{c.status}</dt>
                <dd className="bc-verdict">{c.statusValue}</dd>
              </div>
            </dl>
            <p
              className="bc-stamp"
              aria-label={`${c.stamp}: ${t.hero.availability}`}
            >
              <span>{c.stamp}</span>
              <small>{t.hero.availability}</small>
            </p>
            <h1 id="bc-title">{c.title}</h1>
            <p className="bc-lead">{t.hero.lead}</p>
          </section>

          <Section n={1} id="tldr" title={c.tldr}>
            <ul className="bc-summary">
              {c.summary.map((s) => (
                <li key={s.value}>
                  <strong>{s.value}</strong>
                  <span>{s.text}</span>
                </li>
              ))}
            </ul>
            <p className="bc-scope">{c.scope}</p>
          </Section>

          <Section n={2} id="roi" title={c.roi}>
            <div className="bc-table-wrap">
              <table className="bc-table bc-roi">
                <thead>
                  <tr>
                    <th scope="col">{c.colInitiative}</th>
                    <th scope="col">{c.colBefore}</th>
                    <th scope="col">{c.colAfter}</th>
                    <th scope="col">{c.colImpact}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((r) => (
                    <tr key={r.initiative}>
                      <th scope="row">{r.initiative}</th>
                      <td className="bc-before">{r.before}</td>
                      <td className="bc-after">
                        <span>{r.after}</span>
                        {r.ratio !== undefined ? (
                          <span className="bc-bar" aria-hidden="true">
                            <span
                              style={{ width: `${Math.round(r.ratio * 100)}%` }}
                            />
                          </span>
                        ) : null}
                      </td>
                      <td>{r.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="bc-note">{c.roiNote}</p>
          </Section>

          <Section n={3} id="evidence" title={c.evidence}>
            <p className="bc-note">{t.projects.privateNote}</p>
            <div className="bc-evidence">
              {t.projects.items.map((p, i) => (
                <article
                  key={p.id}
                  className="bc-case"
                  aria-labelledby={`bc-case-${p.id}`}
                >
                  <header>
                    <span className="bc-exhibit">
                      {locale === "pt" ? "Anexo" : "Exhibit"}{" "}
                      {String.fromCharCode(65 + i)}
                    </span>
                    <h3 id={`bc-case-${p.id}`}>{p.name}</h3>
                    <p className="bc-tag">{p.tag}</p>
                  </header>
                  <div className="bc-case-body">
                    <div>
                      <h4>{c.context}</h4>
                      <p>{p.problem}</p>
                      <h4>{t.projects.labels.actions}</h4>
                      <ul>
                        {p.actions.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <aside aria-label={t.projects.labels.results}>
                      <h4>{t.projects.labels.results}</h4>
                      <ul className="bc-results">
                        {p.results.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                      <p className="bc-stack">{p.stack.join(" · ")}</p>
                    </aside>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section n={4} id="profile" title={c.profileTitle}>
            <dl className="bc-facts">
              {t.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="bc-h3">{c.jobs}</h3>
            <div className="bc-table-wrap">
              <table className="bc-table bc-jobs">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">
                      {locale === "pt" ? "Período" : "Period"}
                    </th>
                    <th scope="col">
                      {locale === "pt" ? "Empresa" : "Company"}
                    </th>
                    <th scope="col">
                      {locale === "pt" ? "Resumo" : "Summary"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.experience.jobs.map((j) => (
                    <tr key={j.company}>
                      <td className="bc-period">{j.period}</td>
                      <th scope="row">
                        {j.company}
                        <span>{j.role}</span>
                      </th>
                      <td>{j.summary}</td>
                    </tr>
                  ))}
                  {t.experience.education.map((e) => (
                    <tr key={e.title}>
                      <td className="bc-period">{e.period}</td>
                      <th scope="row">
                        {e.institution}
                        <span>{t.experience.educationTitle}</span>
                      </th>
                      <td>{e.title}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section n={5} id="skills" title={c.skills}>
            <dl className="bc-skills">
              {t.stack.groups.map((g) => (
                <div key={g.title}>
                  <dt>{g.title}</dt>
                  <dd>
                    <strong>{g.core.join(", ")}</strong>
                    <span>{g.also.join(", ")}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section n={6} id="next" title={c.next}>
            <ol className="bc-steps">
              <li>
                <h3>{c.step1}</h3>
                <p>
                  <a
                    className="bc-btn bc-btn-solid"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  <a
                    className="bc-btn"
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.contact.channels.whatsapp}
                  </a>
                </p>
              </li>
              <li>
                <h3>{c.step2}</h3>
                <p>
                  <a className="bc-btn" href={profile.cvPdf.pt} download>
                    PDF · Português
                  </a>
                  <a className="bc-btn" href={profile.cvPdf.en} download>
                    PDF · English
                  </a>
                </p>
              </li>
              <li>
                <h3>{c.step3}</h3>
                <p>
                  <a
                    className="bc-btn"
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    className="bc-btn"
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </p>
              </li>
            </ol>
          </Section>

          <footer className="bc-foot">
            <p>
              {profile.fullName} · {profile.website}
            </p>
            <p>{c.footer}</p>
          </footer>
        </article>
      </main>

      <VersionSwitcher locale={locale} active="case" />
    </div>
  );
}

function Section({
  n,
  id,
  title,
  children,
}: {
  n: number;
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="bc-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        <span className="bc-num" aria-hidden="true">
          §{n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
