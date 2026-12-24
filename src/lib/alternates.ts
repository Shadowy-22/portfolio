import { type Locale, routing } from "@/i18n/routing";

/** Dirección de una página en cada idioma. */
export const localizedPaths = (path: string) =>
  Object.fromEntries(
    routing.locales.map((locale) => [locale, locale === routing.defaultLocale ? path || "/" : `/${locale}${path}`]),
  ) as Record<Locale, string>;

/** Se la informa a los buscadores. */
export function alternates(locale: Locale, path: string) {
  const languages = localizedPaths(path);
  return { canonical: languages[locale], languages };
}
