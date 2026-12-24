import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { site } from "@/data/site";
import { type Locale, routing } from "@/i18n/routing";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

/** Imagen que se ve al compartir el enlace. */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { hero } = getContent(locale as Locale);
  const photo = await readFile(join(process.cwd(), "src/assets/portrait-og.jpg"), "base64");

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "0 80px",
        background: "#111713",
        color: "#ebf1ec",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
        <div style={{ display: "flex", fontSize: 44, letterSpacing: -2 }}>
          jba<span style={{ color: "#c5e37c" }}>.</span>
        </div>
        <div style={{ display: "flex", marginTop: 56, fontSize: 84, lineHeight: 1, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: "#c5e37c" }}>{hero.role}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={`data:image/jpeg;base64,${photo}`} width={362} height={420} style={{ borderRadius: 40 }} />
    </div>,
    size,
  );
}
