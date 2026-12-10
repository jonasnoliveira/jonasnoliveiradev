import { describe, expect, it } from "vitest";
import { matchLocale, switchLocalePath } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { pt } from "@/i18n/dictionaries/pt";

/** Structural shape: object keys and array lengths, ignoring the text itself. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "stack" || k === "core" || k === "also" ? "list" : shape(v)]));
  }
  return typeof value;
}

describe("dictionaries", () => {
  it("PT and EN have the same structure", () => {
    expect(shape(en)).toEqual(shape(pt));
  });

  it("have no empty strings", () => {
    const empty: string[] = [];
    const walk = (v: unknown, path: string) => {
      if (typeof v === "string" && v.trim() === "") empty.push(path);
      else if (v && typeof v === "object") Object.entries(v).forEach(([k, c]) => walk(c, `${path}.${k}`));
    };
    walk(pt, "pt");
    walk(en, "en");
    expect(empty).toEqual([]);
  });
});

describe("matchLocale", () => {
  it.each([
    [null, "pt"],
    ["en-US,en;q=0.9", "en"],
    ["pt-BR,pt;q=0.9,en;q=0.8", "pt"],
    ["fr-FR,en;q=0.5", "en"],
    ["de-DE", "pt"],
    ["en;q=0.2,pt;q=0.8", "pt"],
  ])("%s -> %s", (header, expected) => {
    expect(matchLocale(header)).toBe(expected);
  });
});

describe("switchLocalePath", () => {
  it.each([
    ["/pt", "en", "/en"],
    ["/pt/cv", "en", "/en/cv"],
    ["/en/cv", "pt", "/pt/cv"],
    ["/", "en", "/en"],
    ["/cv", "pt", "/pt/cv"],
  ] as const)("%s -> %s = %s", (path, target, expected) => {
    expect(switchLocalePath(path, target)).toBe(expected);
  });
});
