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

/** Línea de terminal: un guiño, no hace falta leerla en voz alta. */
export function Prompt({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={`font-mono text-[15px] leading-snug text-soft md:text-[17px] ${className}`}
    >
      <span className="text-lime">~/portfolio $</span> {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = "",
  command,
  intro,
}: {
  children: ReactNode;
  className?: string;
  /** Comando que "abre" la sección. En el celular va sin la carpeta, para que entre en un renglón. */
  command?: string;
  /** Una línea que cuenta qué se ve en la sección. */
  intro?: string;
}) {
  return (
    <div className={className || "mb-[clamp(22px,2.4vw,30px)]"}>
      {command && (
        <p aria-hidden="true" className="mb-2 font-mono text-[15px] leading-snug text-soft md:text-[17px]">
          <span className="text-lime">
            <span className="max-md:hidden">~/portfolio </span>$
          </span>{" "}
          {command}
        </p>
      )}
      <h2 className="text-[clamp(34px,4.6vw,60px)] leading-none font-[780] tracking-[-0.04em]">
        {children}
        <Dot />
      </h2>
      {intro && <p className="mt-[18px] text-pretty text-soft">{intro}</p>}
    </div>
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
