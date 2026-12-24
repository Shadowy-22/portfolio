import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hills } from "@/components/hills";
import { About, Contact, Hero, Path, Projects, Tech } from "@/components/sections";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/alternates";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternates(locale as Locale, "") };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const content = getContent(locale as Locale);

  return (
    <>
      <main id="contenido">
        <Hero content={content} />
        <Projects content={content} />
        <Hills to="base" variant={1} />
        <Path content={content} />
        <Hills to="surface" variant={2} />
        <Tech content={content} />
        <Hills to="base" variant={3} />
        <About content={content} />
        <Hills to="surface" variant={4} />
      </main>
      <Contact content={content} />
    </>
  );
}
