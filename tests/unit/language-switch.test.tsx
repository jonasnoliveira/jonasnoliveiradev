import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageSwitch } from "@/components/language-switch";

vi.mock("next/navigation", () => ({ usePathname: () => "/pt/cv" }));

describe("LanguageSwitch", () => {
  it("links to the same page in each locale and marks the current one", () => {
    render(<LanguageSwitch current="pt" label="Idioma" />);
    expect(screen.getByRole("navigation", { name: "Idioma" })).toBeInTheDocument();
    const english = screen.getByRole("link", { name: "English" });
    const portuguese = screen.getByRole("link", { name: "Português" });
    expect(english).toHaveAttribute("href", "/en/cv");
    expect(portuguese).toHaveAttribute("aria-current", "true");
    expect(english).not.toHaveAttribute("aria-current");
  });
});
