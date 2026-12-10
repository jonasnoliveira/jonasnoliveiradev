"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
};

export function SiteHeader({ locale, nav, a11y }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#about", label: nav.about },
    { href: "#projects", label: nav.projects },
    { href: "#experience", label: nav.experience },
    { href: "#stack", label: nav.stack },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 print:hidden",
        scrolled || open ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href={`/${locale}`} className="font-mono text-sm font-semibold tracking-tight">
          jonas<span className="text-primary">.dev</span>
        </Link>

        <nav aria-label={a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-full px-3 py-2 text-muted transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={`/${locale}/cv`}
                className="rounded-full px-3 py-2 text-muted transition-colors hover:text-foreground"
              >
                {nav.cv}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitch current={locale} label={a11y.switchLanguage} />
          <ThemeToggle label={a11y.toggleTheme} />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? a11y.closeMenu : a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-border md:hidden">
        <nav aria-label={a11y.mainNav}>
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-base text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href={`/${locale}/cv`} className="block py-3 text-base text-foreground">
                {nav.cv}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
