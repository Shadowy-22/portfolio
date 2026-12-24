"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/animate-canvas";
import { BASE, grow, LIME, paint, type Point, seeded, type Segment, STEM } from "@/lib/plants";

/** El canvas empieza más arriba que la lista, para que las primeras hojas no se corten. */
const TOP = 130;

/** Línea de tiempo: un tallo que crece a medida que se baja por la página. */
export function Timeline({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const list = listRef.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stem: Segment[] = [];
    let nodes: Point[] = [];
    let height = 0;

    return animateCanvas(canvasRef.current!, {
      build: (_, h) => {
        height = h;
        ({ stem, nodes } = buildStem(list, h));
      },
      draw: (ctx) => {
        const rect = list.getBoundingClientRect();
        const progress = still ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.72 - rect.top) / rect.height));
        // En este tallo el "tiempo" es la altura: crece con el scroll.
        const reached = TOP - 120 + progress * (height - TOP + 180);
        paint(ctx, stem, reached, 0);
        for (const [x, y] of nodes) {
          const on = reached > y;
          ctx.beginPath();
          ctx.arc(x, y, on ? 9 : 7, 0, 2 * Math.PI);
          ctx.fillStyle = on ? LIME : BASE;
          ctx.fill();
          if (on) continue;
          ctx.strokeStyle = STEM;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      },
    });
  }, []);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-[min(520px,92vw)]"
        style={{ top: -TOP, height: `calc(100% + ${TOP}px)` }}
      />
      <ol ref={listRef} className="relative grid max-w-[820px] gap-11 pl-18 md:pl-26">
        {children}
      </ol>
    </div>
  );
}

function buildStem(list: HTMLElement, height: number) {
  const stem: Segment[] = [];
  const random = seeded(9);
  const lane = innerWidth < 820 ? 70 : 100;
  const xAt = (y: number) => lane * 0.5 + Math.sin((y - TOP) * 0.021) * lane * 0.09;
  const nodes = [...list.children].map((li): Point => {
    const y = (li as HTMLElement).offsetTop + 15 + TOP;
    return [xAt(y), y];
  });

  let step = 0;
  for (let y = TOP + 15; y < height - 6; y += 8) {
    const next = Math.min(height - 6, y + 8);
    const middle = (y + next) / 2;
    stem.push({ x: xAt(y), y, x2: xAt(next), y2: next, cx: xAt(middle), cy: middle, width: 3.5, start: y, duration: 8 });

    step++;
    if (step % 5 || nodes.some(([, ny]) => Math.abs(ny - y) <= 20)) continue;
    const side = (step / 5) % 2 ? 1 : -1;
    const twig: Segment[] = [];
    grow(twig, random, [xAt(next), next], Math.PI / 2 - side * (1.9 + random() * 0.4), lane * 0.13, 2, next, 1, { leaf: 0.9 });
    for (const s of twig) {
      s.start = next + (s.start - next) * 0.12;
      s.duration = 30;
      if (s.leaf) s.leaf = { ...s.leaf, duration: 30, radius: Math.min(s.leaf.radius, 3.6) };
    }
    stem.push(...twig);
  }
  return { stem, nodes };
}
