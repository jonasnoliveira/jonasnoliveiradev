import type { MetadataRoute } from "next";
import { htmlLang, locales, siteUrl } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/cv", priority: 0.8 },
  ];
  const lastModified = new Date();

  return paths.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
