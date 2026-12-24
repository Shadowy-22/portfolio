"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { languages, type Locale, routing } from "@/i18n/routing";
import { CheckIcon, ChevronIcon, GlobeIcon } from "./icons";

export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Se cierra con Escape o al tocar afuera.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPointer);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className="relative ml-auto md:ml-2">
      <button
        type="button"
        aria-label={`${label}: ${languages[locale].name}`}
        aria-expanded={open}
        aria-controls="languages"
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-12 items-center gap-2 px-3 text-base font-[550] hover:text-lime"
      >
        <GlobeIcon className="size-5 text-lime" />
        {locale.toUpperCase()}
        <ChevronIcon className={`size-3 transition-transform ${open ? "-rotate-90" : "rotate-90"}`} />
      </button>
      <ul
        id="languages"
        hidden={!open}
        className="absolute top-full right-0 w-44 rounded-2xl border border-line bg-surface p-1.5 shadow-xl shadow-black/40"
      >
        {routing.locales.map((id) => {
          const { name, tag } = languages[id];
          const link = {
            lang: tag,
            hrefLang: tag,
            "aria-current": id === locale ? ("true" as const) : undefined,
            className:
              "flex min-h-11 items-center justify-between rounded-[10px] px-3 text-base font-[550] hover:bg-raised aria-[current=true]:text-lime",
            children: (
              <>
                {name}
                {id === locale && <CheckIcon className="size-4" />}
              </>
            ),
          };
          return (
            <li key={id}>
              {pathname === "/" ? (
                <Link href="/" locale={id} scroll={false} onClick={() => setOpen(false)} {...link} />
              ) : (
                // En un proyecto hace falta una carga completa: si no, Next abre la ficha
                // en una ventana sobre la página en el idioma anterior.
                <a href={`/${id}${pathname}`} {...link} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
