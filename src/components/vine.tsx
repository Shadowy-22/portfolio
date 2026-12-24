"use client";

import { useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/animate-canvas";
import { bezier, grow, paint, type Point, seeded, type Segment, trace } from "@/lib/plants";

/**
 * Enredadera de la portada: sale de la colina y rodea la foto.
 * Mide los elementos marcados con data-vine dentro de la misma sección.
 */
export function Vine() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    let plant: Segment[] = [];

    return animateCanvas(canvas, {
      build: (width, height) => {
        plant = buildVine(canvas, section, width, height);
      },
      draw: (ctx, elapsed, now) => paint(ctx, plant, elapsed - 250, now),
    });
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute -top-19 left-0 h-[calc(100%+76px)] w-full"
    />
  );
}

function buildVine(canvas: HTMLCanvasElement, section: HTMLElement, width: number, height: number) {
  const plant: Segment[] = [];
  const random = seeded(21);
  const origin = canvas.getBoundingClientRect();
  const photo = section.querySelector("[data-vine=photo]")!.getBoundingClientRect();
  // En el celular la foto va arriba del texto y no hay lugar para el tallo.
  const small = matchMedia("(width < 40rem)").matches;

  // Mitad del ancho y del alto de la foto, y su centro.
  const a = photo.width / 2;
  const b = photo.height / 2;
  const cx = photo.left - origin.left + a;
  const cy = photo.top - origin.top + b;

  // Separación entre el marco y la foto: se achica si no hay lugar arriba o a los costados.
  const gap = small ? 15 : 34;
  const gapTop = Math.max(8, Math.min(gap, cy - b - 112));
  const gapLeft = small ? gap : Math.max(8, Math.min(gap, cx - a - textRight(section, origin.left) - 60));
  const gapRight = small ? gap : Math.max(8, Math.min(gap, width - cx - a - 56));
  const bottom = cy + b + gap;

  const twig = a * (small ? 0.27 : 0.3);
  const sprout = (scale: number) => (at: Point, angle: number, side: 1 | -1, start: number) =>
    grow(
      plant,
      random,
      at,
      angle + side * (0.7 + random() * 0.4),
      twig * (0.3 + random() * 0.2) * scale,
      2.4,
      start,
      random() < 0.45 ? 2 : 1,
      { leaf: 0.88 },
    );

  let start = 0;
  if (!small) {
    const x0 = cx - a * 1.05;
    const rise = height - bottom;
    const stem = bezier([x0, height], [x0 + a * 0.1, height - rise * 0.62], [cx - a * 0.05, height - rise * 0.5], [cx, bottom], 26);
    start = trace(plant, stem, { from: a * 0.062, to: a * 0.036, start: 0, msPerPx: 3, every: 40 }, sprout(0.8));
  }

  // Dos guías rodean la foto, una por lado, y se cruzan arriba.
  for (const side of [-1, 1]) {
    const path: Point[] = [];
    for (let i = 0; i <= 66; i++) {
      const angle = Math.PI / 2 - ((side * i) / 66) * Math.PI * 1.04;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      const wave = Math.sin(i * 0.52 + side) * (small ? 4 : 8) * Math.min(1, i / 6);
      path.push([
        cx + Math.sign(c) * Math.abs(c) ** 0.36 * (a + (c < 0 ? gapLeft : gapRight) + wave),
        cy + Math.sign(s) * Math.abs(s) ** 0.36 * (b + (s < 0 ? gapTop : gap) + wave),
      ]);
    }
    trace(
      plant,
      path,
      { from: a * 0.034, to: 1.8, start: start + (side > 0 ? 0 : 120), msPerPx: 1.3, every: small ? 23 : 29 },
      sprout(1),
    );
  }
  return plant;
}

/** Hasta dónde llega de verdad el texto de la portada, no la caja que lo contiene. */
function textRight(section: HTMLElement, left: number) {
  const range = document.createRange();
  const edges = [...section.querySelectorAll("[data-vine=text]")].map((el) => {
    range.selectNodeContents(el);
    return range.getBoundingClientRect().right;
  });
  return Math.max(0, ...edges) - left;
}
