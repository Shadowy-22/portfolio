"use client";

import { useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/animate-canvas";
import { bezier, grow, paint, type Point, seeded, type Segment, trace } from "@/lib/plants";

/** Dos ramas que nacen en los bordes y crecen a los costados de un elemento centrado de ancho `gap`. */
export function SideBranches({ gap, className = "" }: { gap: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let plant: Segment[] = [];
    return animateCanvas(ref.current!, {
      threshold: 0.4,
      build: (width, height) => {
        plant = buildBranches(width, height, (width - gap) / 2);
      },
      draw: (ctx, elapsed, now) => paint(ctx, plant, elapsed, now),
    });
  }, [gap]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute ${className}`} />;
}

/** `room` es el espacio libre a cada lado. */
function buildBranches(width: number, height: number, room: number) {
  const plant: Segment[] = [];
  const random = seeded(8);
  const twig = Math.min(46, room * 0.34);

  for (const side of [-1, 1]) {
    const at = (x: number, y: number): Point => [side < 0 ? x * room : width - x * room, y * height];
    // La derecha sale más abajo y llega más alto, para que no sean un espejo.
    const drop = side < 0 ? 0 : 0.07;
    const stem = bezier(at(-0.05, 0.86 + drop), at(0.75, 0.74 + drop), at(0.12, 0.42), at(0.56, 0.17 - drop), 30);
    trace(
      plant,
      stem,
      { from: 4.5, to: 1.8, start: side < 0 ? 0 : 160, msPerPx: 3, every: 21 },
      (point, angle, turn, start) =>
        grow(
          plant,
          random,
          point,
          angle + turn * (0.7 + random() * 0.4),
          twig * (0.6 + random() * 0.35),
          2.2,
          start,
          random() < 0.5 ? 2 : 1,
          { leaf: 0.9 },
        ),
    );
  }
  return plant;
}
