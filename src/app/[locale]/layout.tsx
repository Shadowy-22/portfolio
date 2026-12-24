import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { getContent } from "@/content";
import { site } from "@/data/site";
import { languages, routing } from "@/i18n/routing";
import "../globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { meta } = getContent(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: `%s | ${site.name}` },
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: languages[locale].openGraph,
      // Captura de la portada: si se rehace, subir la versión para que no quede la anterior guardada.
      images: [{ url: `/og/${locale}.jpg?v=2`, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, modal, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { nav, ui } = getContent(locale);

  return (
    <html
      lang={languages[locale].tag}
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} ${jetbrains.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-xl focus:bg-lime focus:px-5 focus:py-3 focus:font-semibold focus:text-lime-ink"
          >
            {ui.skip}
          </a>
          <SiteHeader
            locale={locale}
            nav={nav}
            ui={{ home: ui.home, menu: ui.menu, language: ui.language }}
          />
          {children}
          {modal}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
