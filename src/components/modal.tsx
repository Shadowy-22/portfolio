"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useRouter } from "@/i18n/navigation";
import { CloseIcon } from "./icons";
import { Dot } from "./ui";

/** Ventana sobre la página. Cerrarla es volver atrás, así el botón del navegador también la cierra. */
export function Modal({ title, closeLabel, children }: { title: string; closeLabel: string; children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        router.back();
      }}
      onClick={(e) => e.target === e.currentTarget && router.back()}
      className="m-auto max-h-none max-w-none overflow-auto overscroll-contain bg-night text-ink [scrollbar-color:var(--color-line)_transparent] backdrop:bg-[rgb(6_9_7/0.78)] open:animate-enter max-md:h-dvh max-md:w-screen md:max-h-[calc(100dvh-48px)] md:w-[min(1000px,calc(100vw-48px))] md:rounded-[26px] md:border md:border-line"
    >
      <div className="sticky top-0 z-2 flex items-center gap-4 border-b border-line bg-night py-2.5 pr-3.5 pl-[18px] md:py-4 md:pr-5 md:pl-9">
        <h1
          id="modal-title"
          tabIndex={-1}
          autoFocus
          className="text-[clamp(24px,3vw,34px)] leading-none font-[780] tracking-[-0.04em] outline-0"
        >
          {title}
          <Dot />
        </h1>
        <button
          type="button"
          aria-label={closeLabel}
          onClick={() => router.back()}
          className="ml-auto grid size-12 shrink-0 place-items-center rounded-full bg-raised hover:text-lime"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>
      <div className="px-[18px] pt-6 pb-10 md:px-9 md:pt-8">{children}</div>
    </dialog>
  );
}
