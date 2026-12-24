import { getLocale } from "next-intl/server";
import { buttonPrimary, Dot } from "@/components/ui";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default async function NotFound() {
  const { notFound, ui } = getContent((await getLocale()) as Locale);
  return (
    <main id="contenido" className="wrap grid min-h-[70svh] content-center justify-items-start gap-5">
      <h1 className="text-[clamp(38px,5vw,64px)] leading-none font-[780] tracking-[-0.04em]">
        {notFound.title}
        <Dot />
      </h1>
      <p className="text-soft">{notFound.text}</p>
      <Link href="/" className={buttonPrimary}>
        {ui.backHome}
      </Link>
    </main>
  );
}
