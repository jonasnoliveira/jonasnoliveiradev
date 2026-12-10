import { htmlLang, siteUrl, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { profile } from "@/lib/site";

export function PersonJsonLd({ locale, t }: { locale: Locale; t: Dictionary }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: profile.fullName,
    url: `${siteUrl}/${locale}`,
    email: `mailto:${profile.email}`,
    jobTitle: locale === "pt" ? "Engenheiro de Software Full Stack" : "Full Stack Software Engineer",
    description: t.meta.description,
    worksFor: { "@type": "Organization", name: "Minas Verde John Deere" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Unincor" },
    address: { "@type": "PostalAddress", addressLocality: "Lavras", addressRegion: "MG", addressCountry: "BR" },
    knowsLanguage: ["pt-BR", "en"],
    knowsAbout: t.stack.groups.flatMap((g) => g.core),
    sameAs: [profile.linkedinUrl, profile.githubUrl],
    inLanguage: htmlLang[locale],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
