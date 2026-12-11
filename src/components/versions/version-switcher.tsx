import type { Locale } from "@/i18n/config";

export type VersionId = "current" | "editorial" | "blueprint";

const copy: Record<Locale, { label: string; names: Record<VersionId, string> }> = {
  pt: { label: "Versões do portfólio", names: { current: "Atual", editorial: "Editorial", blueprint: "Blueprint" } },
  en: { label: "Portfolio versions", names: { current: "Current", editorial: "Editorial", blueprint: "Blueprint" } },
};

const paths: Record<VersionId, string> = { current: "", editorial: "/v/editorial", blueprint: "/v/blueprint" };

/**
 * Floating picker shown only on the preview versions, so the alternatives can be
 * compared side by side. Styled with the theme tokens, which each version overrides.
 */
export function VersionSwitcher({ locale, active }: { locale: Locale; active: VersionId }) {
  const t = copy[locale];
  return (
    <nav
      aria-label={t.label}
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background/90 p-1 text-xs shadow-lg backdrop-blur print:hidden"
    >
      {(Object.keys(paths) as VersionId[]).map((id) => (
        <a
          key={id}
          href={`/${locale}${paths[id]}`}
          aria-current={id === active ? "page" : undefined}
          className={
            id === active
              ? "rounded-full bg-foreground px-3 py-1.5 font-medium text-background"
              : "rounded-full px-3 py-1.5 text-muted transition-colors hover:text-foreground"
          }
        >
          {t.names[id]}
        </a>
      ))}
    </nav>
  );
}
