type Props = {
  /** Fondo de la sección que empieza debajo. */
  to: "base" | "surface";
  /** Cambia la forma, para que no haya dos colinas iguales. */
  variant: number;
};

const WIDTH = 1366;
const HEIGHT = 120;

function ridge(level: number, amplitude: number, phase: number, frequency: number) {
  let d = `M0 ${HEIGHT + 2}`;
  for (let x = 0; x <= WIDTH; x += 14) {
    const y =
      HEIGHT * level -
      Math.sin(x * frequency + phase) * HEIGHT * amplitude -
      Math.sin(x * frequency * 2.3 + phase * 1.7) * HEIGHT * amplitude * 0.35;
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L${WIDTH} ${HEIGHT + 2}Z`;
}

/** Separador entre secciones: dos lomas, la de atrás en un tono intermedio. */
export function Hills({ to, variant }: Props) {
  const toBase = to === "base";
  return (
    <div
      aria-hidden="true"
      className={`relative -mb-px h-[clamp(70px,9vw,120px)] overflow-hidden ${toBase ? "bg-surface" : ""}`}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute left-1/2 h-full w-full min-w-[900px] -translate-x-1/2"
      >
        <path d={ridge(0.42, 0.24, variant * 2 + 0.6, 0.0052)} fill={toBase ? "#161e18" : "#151c17"} />
        <path
          d={ridge(0.66, 0.2, variant * 2 + 3.1, 0.0043)}
          className={toBase ? "fill-night" : "fill-surface"}
        />
      </svg>
    </div>
  );
}
