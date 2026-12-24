"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/content/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { CloseIcon, MenuIcon } from "./icons";
import { LanguageMenu } from "./language-menu";

type Props = { locale: Locale; nav: Content["nav"]; ui: Pick<Content["ui"], "home" | "menu" | "language"> };

export function SiteHeader({ locale, nav, ui }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(scrollY > 90);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const sections = [
    ["/#proyectos", nav.projects],
    ["/#recorrido", nav.path],
    ["/#tecnologias", nav.tech],
    ["/#sobre-mi", nav.about],
    ["/#contacto", nav.contact],
  ];

  return (
    <header className={`sticky top-0 z-20 ${scrolled || open ? "bg-night/90 backdrop-blur-[10px]" : ""}`}>
      <div className="wrap flex min-h-19 items-center">
        <Link
          href="/"
          aria-label={ui.home}
          className="inline-flex min-h-12 items-center text-[30px] font-[850] tracking-[-0.06em]"
        >
          jba<b className="text-lime">.</b>
        </Link>

        <nav
          id="menu"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-night px-[18px] pb-4 md:static md:ml-auto md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}
        >
          {sections.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-3 font-[550] hover:text-lime md:px-3.5 md:text-base"
            >
              {label}
            </Link>
          ))}
        </nav>

        <LanguageMenu locale={locale} label={ui.language} />
        <button
          type="button"
          aria-label={ui.menu}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-12 place-items-center md:hidden"
        >
          {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-6" />}
        </button>
      </div>
    </header>
  );
}
