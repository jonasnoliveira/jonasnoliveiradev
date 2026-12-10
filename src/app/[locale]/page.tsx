import { notFound } from "next/navigation";
import { PersonJsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.a11y.skipToContent}
      </a>
      <SiteHeader locale={locale} nav={t.nav} a11y={t.a11y} />
      <main id="main">
        <Hero locale={locale} t={t.hero} />
        <About t={t.about} />
        <Projects t={t.projects} />
        <Experience t={t.experience} />
        <Stack t={t.stack} />
        <Contact t={t.contact} />
      </main>
      <SiteFooter t={t.footer} />
      <PersonJsonLd locale={locale} t={t} />
    </>
  );
}
