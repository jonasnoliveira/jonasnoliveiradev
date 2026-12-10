import { ImageResponse } from "next/og";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jonas Oliveira · Full Stack Software Engineer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "pt";
  const t = getDictionary(locale);
  const role = locale === "pt" ? "Engenheiro de Software Full Stack" : "Full Stack Software Engineer";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#09090d",
          backgroundImage: "radial-gradient(circle at 0% 0%, rgba(139,92,246,0.35), transparent 55%)",
          color: "#ececf1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a78bfa", fontFamily: "monospace" }}>jonasdev.com.br</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>Jonas Oliveira</div>
          <div style={{ fontSize: 36, color: "#c4b5fd", marginTop: 8 }}>{role}</div>
          <div style={{ fontSize: 30, color: "#a3a3b2", marginTop: 28, maxWidth: 960, lineHeight: 1.3 }}>{t.hero.title}</div>
        </div>
        <div style={{ display: "flex", gap: 48 }}>
          {t.hero.metrics.map((m) => (
            <div key={m.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: "#f472b6" }}>{m.value}</div>
              <div style={{ fontSize: 22, color: "#a3a3b2" }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
