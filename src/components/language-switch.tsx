"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { locales, switchLocalePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const labels: Record<Locale, { short: string; long: string }> = {
  pt: { short: "PT", long: "Português" },
  en: { short: "EN", long: "English" },
};

/** Switches language while keeping the current path and section (#hash). */
export function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;

  function go(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.location.assign(switchLocalePath(pathname, target) + window.location.hash);
  }

  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-border p-0.5 font-mono text-xs">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <a
            key={locale}
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale === "pt" ? "pt-BR" : "en"}
            lang={locale === "pt" ? "pt-BR" : "en"}
            aria-current={active ? "true" : undefined}
            title={labels[locale].long}
            onClick={(e) => go(e, locale)}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              active ? "bg-foreground text-background" : "text-muted hover:text-foreground",
            )}
          >
            <span aria-hidden="true">{labels[locale].short}</span>
            <span className="sr-only">{labels[locale].long}</span>
          </a>
        );
      })}
    </nav>
  );
}
