import type { ReactNode } from "react";

/** Estilos de botón, para usar tanto en enlaces como en botones. */
const button = "inline-flex min-h-[50px] items-center gap-2.5 rounded-xl px-6 font-[650]";
export const buttonPrimary = `${button} bg-lime text-lime-ink hover:brightness-108`;
export const buttonSecondary = `${button} bg-raised hover:text-lime`;
export const buttonOutline = `${button} border border-line hover:border-lime`;

/** Los títulos terminan siempre con el punto de color. */
export function Dot() {
  return (
    <span aria-hidden="true" className="text-lime">
      .
    </span>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-[clamp(34px,4.6vw,60px)] leading-none font-[780] tracking-[-0.04em] ${className || "mb-[clamp(26px,3vw,40px)]"}`}
    >
      {children}
      <Dot />
    </h2>
  );
}

export function StackList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((name) => (
        <li key={name} className="rounded-lg bg-raised px-3 py-1 text-base font-[550]">
          {name}
        </li>
      ))}
    </ul>
  );
}
