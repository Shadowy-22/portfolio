"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/animate-canvas";
import { BASE, bezier, grow, LIME, paint, type Point, seeded, type Segment, STEM } from "@/lib/plants";

/** El canvas empieza más arriba que la lista, para que las primeras hojas no se corten. */
const TOP = 130;

/** Línea de tiempo: una planta con forma de historial de Git, que crece a medida que se baja por la página. */
export function Timeline({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const list = listRef.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stem: Segment[] = [];
    let branches: Segment[] = [];
    let forks: Point[] = [];
    let nodes: Point[] = [];
    let height = 0;

    return animateCanvas(canvasRef.current!, {
      build: (_, h) => {
        height = h;
        ({ stem, branches, nodes, forks } = buildGitGraph(list, h));
      },
      draw: (ctx) => {
        const rect = list.getBoundingClientRect();
        const progress = still ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.72 - rect.top) / rect.height));
        // En este tallo el "tiempo" es la altura: crece con el scroll.
        const reached = TOP - 120 + progress * (height - TOP + 180);
        paint(ctx, stem, reached, 0);
        paint(ctx, branches, reached, 0, BRANCH);
        drawCommits(ctx, nodes, forks, reached);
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
      <ol ref={listRef} className="relative grid max-w-[820px] gap-11 pl-18 md:pl-26 xl:max-w-none xl:gap-18">
        {children}
      </ol>
    </div>
  );
}

/** Verde intermedio: separa las ramas del tronco. */
const BRANCH = "#718f4c";

/** El recorrido como historial de Git: la carrera es el tronco y cada experiencia, una rama que vuelve a él. */
function buildGitGraph(list: HTMLElement, height: number) {
  const stem: Segment[] = [];
  const branches: Segment[] = [];
  const forks: Point[] = [];
  const random = seeded(9);
  const wide = innerWidth >= 820;
  const main = wide ? 32 : 18;
  const lane = wide ? 68 : 48;
  const ys = [...list.children].map((li) => (li as HTMLElement).offsetTop + 15 + TOP);
  const nodes = ys.map((y, i): Point => [i ? lane : main, y]);
  const end = height - 6;

  const line = (out: Segment[], path: Point[], width: number) => {
    for (let i = 1; i < path.length; i++) {
      const [x, y] = path[i - 1];
      const [x2, y2] = path[i];
      out.push({
        x,
        y,
        x2,
        y2,
        cx: (x + x2) / 2,
        cy: (y + y2) / 2,
        width,
        start: y,
        duration: Math.max(1, y2 - y),
      });
    }
  };
  const sprout = (out: Segment[], [x, y]: Point, side: 1 | -1) => {
    const twig: Segment[] = [];
    grow(twig, random, [x, y], Math.PI / 2 - side * (1.9 + random() * 0.4), wide ? 8 : 5, 2, y, 1, {
      leaf: 0.95,
    });
    for (const s of twig) {
      s.start = y + (s.start - y) * 0.12;
      s.duration = 30;
      if (s.leaf) s.leaf = { ...s.leaf, duration: 30, radius: Math.min(s.leaf.radius, wide ? 2.7 : 2) };
    }
    out.push(...twig);
  };

  line(stem, bezier([main, ys[0]], [main, ys[0] + 40], [main, end - 40], [main, end], 60), 3.5);
  for (let y = ys[0] + 70; y < end - 30; y += 92) sprout(stem, [main, y], -1);

  ys.slice(1).forEach((y, i) => {
    const next = ys[i + 2] ?? end + 90;
    const from = y - 78;
    const to = Math.min(end - 14, next - 96);
    const bend = Math.min(64, (to - y) * 0.45);
    line(branches, bezier([main, from], [main, from + 40], [lane, y - 56], [lane, y - 12], 18), 3);
    line(
      branches,
      [
        [lane, y - 12],
        [lane, y],
        [lane, to - bend],
      ],
      3,
    );
    line(
      branches,
      bezier([lane, to - bend], [lane, to - bend * 0.4], [main, to - bend * 0.6], [main, to], 18),
      3,
    );
    for (let s = y + 38, k = 0; s < to - bend; s += 40, k++) sprout(branches, [lane, s], k % 2 ? -1 : 1);
    forks.push([main, from], [main, to]);
  });
  return { stem, branches, nodes, forks };
}

/** Los commits: un aro en cada etapa y un punto donde una rama sale o vuelve. */
function drawCommits(ctx: CanvasRenderingContext2D, nodes: Point[], forks: Point[], reached: number) {
  for (const [x, y] of forks) {
    if (reached <= y) continue;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fillStyle = BRANCH;
    ctx.fill();
  }
  for (const [x, y] of nodes) {
    const on = reached > y;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, 2 * Math.PI);
    ctx.fillStyle = BASE;
    ctx.fill();
    ctx.strokeStyle = on ? LIME : STEM;
    ctx.lineWidth = on ? 4 : 3;
    ctx.stroke();
  }
}
