import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en", "pt"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  // La primera vez decide el navegador. Si la persona cambia el idioma, se recuerda un año.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export type Locale = (typeof routing.locales)[number];

/** Nombre de cada idioma en su propio idioma, y sus códigos regionales. */
export const languages: Record<Locale, { name: string; tag: string; openGraph: string }> = {
  es: { name: "Español", tag: "es-AR", openGraph: "es_AR" },
  en: { name: "English", tag: "en", openGraph: "en_US" },
  pt: { name: "Português", tag: "pt-BR", openGraph: "pt_BR" },
};
