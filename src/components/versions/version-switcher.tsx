import type { Locale } from "@/i18n/config";

export type VersionId =
  "current" | "editorial" | "blueprint" | "case" | "keynote";

const copy: Record<
  Locale,
  { label: string; names: Record<VersionId, string> }
> = {
  pt: {
    label: "Versões do portfólio",
    names: {
      current: "Atual",
      editorial: "Editorial",
      blueprint: "Blueprint",
      case: "Business Case",
      keynote: "Keynote",
    },
  },
  en: {
    label: "Portfolio versions",
    names: {
      current: "Current",
      editorial: "Editorial",
      blueprint: "Blueprint",
      case: "Business Case",
      keynote: "Keynote",
    },
  },
};

const paths: Record<VersionId, string> = {
  current: "",
  editorial: "/v/editorial",
  blueprint: "/v/blueprint",
  case: "/v/case",
  keynote: "/v/keynote",
};

/**
 * Floating picker shown only on the preview versions, so the alternatives can be
 * compared side by side. Styled with the theme tokens, which each version overrides.
 */
export function VersionSwitcher({
  locale,
  active,
}: {
  locale: Locale;
  active: VersionId;
}) {
  const t = copy[locale];
  return (
    <nav
      aria-label={t.label}
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-background/90 p-1 text-[11px] whitespace-nowrap shadow-lg backdrop-blur [scrollbar-width:none] sm:gap-1 sm:text-xs print:hidden"
    >
      {(Object.keys(paths) as VersionId[]).map((id) => (
        <a
          key={id}
          href={`/${locale}${paths[id]}`}
          aria-current={id === active ? "page" : undefined}
          className={
            id === active
              ? "shrink-0 rounded-full bg-foreground px-2.5 py-1.5 font-medium text-background sm:px-3"
              : "shrink-0 rounded-full px-2.5 py-1.5 text-muted transition-colors hover:text-foreground sm:px-3"
          }
        >
          {t.names[id]}
        </a>
      ))}
    </nav>
  );
}
