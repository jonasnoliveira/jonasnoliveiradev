import type { Metadata } from "next";
import { htmlLang, locales, ogLocale, siteUrl, type Locale } from "@/i18n/config";
import { profile } from "@/lib/site";

/** Canonical + hreflang alternates for a path that exists in every locale ("" or "/cv"). */
export function alternatesFor(locale: Locale, path: "" | "/cv"): Metadata["alternates"] {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [htmlLang[l], `${siteUrl}/${l}${path}`]),
  );
  languages["x-default"] = `${siteUrl}/pt${path}`;
  return { canonical: `${siteUrl}/${locale}${path}`, languages };
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: "" | "/cv";
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: path === "" ? "profile" : "website",
      url: `${siteUrl}/${locale}${path}`,
      siteName: profile.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}
