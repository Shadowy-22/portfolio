/** Motor de las plantas: genera ramas con hojas y las dibuja en un canvas. */

export const LIME = "#c5e37c";
export const STEM = "#38483d";
export const BASE = "#111713";

export type Segment = {
  x: number;
  y: number;
  x2: number;
  y2: number;
  /** Punto de control de la curva. */
  cx: number;
  cy: number;
  width: number;
  /** Cuándo empieza a crecer y cuánto tarda, en ms. */
  start: number;
  duration: number;
  leaf?: { angle: number; radius: number; phase: number; duration: number };
};

export type Point = [x: number, y: number];
export type Random = () => number;

type GrowOptions = {
  /** Probabilidad de que una punta tenga hoja. */
  leaf: number;
  /** Ángulo hacia el que tiende a crecer, y con cuánta fuerza. */
  aim?: number;
  pull?: number;
};

/** Azar con semilla: la planta sale siempre igual. */
export function seeded(seed: number): Random {
  let n = seed;
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hace crecer una rama que se divide `depth` veces. */
export function grow(
  out: Segment[],
  random: Random,
  [x, y]: Point,
  angle: number,
  length: number,
  width: number,
  start: number,
  depth: number,
  options: GrowOptions,
) {
  const { leaf, aim = 0, pull = 0 } = options;
  const bent = angle + (random() - 0.5) * 0.5;
  const x2 = x + Math.cos(bent) * length;
  const y2 = y + Math.sin(bent) * length;
  const duration = 140 + length * 4;
  const hasLeaf = depth === 0 && random() < leaf;
  out.push({
    x,
    y,
    x2,
    y2,
    cx: x + Math.cos(angle) * length * 0.6,
    cy: y + Math.sin(angle) * length * 0.6,
    width,
    start,
    duration,
    leaf: hasLeaf
      ? { angle: bent, radius: 2.2 + random() * 3, phase: random() * 6, duration: 400 }
      : undefined,
  });
  if (depth === 0) return;

  const children = depth > 2 && random() < 0.35 ? 3 : 2;
  for (let i = 0; i < children; i++) {
    let next =
      children === 2
        ? bent + (i ? 1 : -1) * (0.28 + random() * 0.35)
        : bent + (i - 1) * (0.5 + random() * 0.2);
    if (pull) next += Math.atan2(Math.sin(aim - next), Math.cos(aim - next)) * pull;
    grow(
      out,
      random,
      [x2, y2],
      next,
      length * (0.7 + random() * 0.2),
      width * 0.66,
      start + duration * 0.8,
      depth - 1,
      options,
    );
  }
}

/** Puntos de una curva, para usarla como camino de un tallo. */
export function bezier(p0: Point, p1: Point, p2: Point, p3: Point, steps: number): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    const at = (k: 0 | 1) => u ** 3 * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t ** 3 * p3[k];
    return [at(0), at(1)];
  });
}

/** Tallo que sigue un camino y pide un brote cada `every` píxeles, alternando el lado. Devuelve cuándo termina. */
export function trace(
  out: Segment[],
  path: Point[],
  {
    from,
    to,
    start,
    msPerPx,
    every,
  }: { from: number; to: number; start: number; msPerPx: number; every: number },
  sprout: (at: Point, angle: number, side: 1 | -1, start: number) => void,
) {
  let time = start;
  let travelled = 0;
  let side: 1 | -1 = 1;
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1];
    const [bx, by] = path[i];
    const length = Math.hypot(bx - ax, by - ay);
    const duration = length * msPerPx;
    out.push({
      x: ax,
      y: ay,
      x2: bx,
      y2: by,
      cx: (ax + bx) / 2,
      cy: (ay + by) / 2,
      width: from + ((to - from) * i) / path.length,
      start: time,
      duration,
    });
    time += duration;
    travelled += length;
    if (travelled > every) {
      travelled = 0;
      side = side === 1 ? -1 : 1;
      sprout([bx, by], Math.atan2(by - ay, bx - ax), side, time);
    }
  }
  return time;
}

/** Dibuja la planta tal como está en el momento `elapsed`. `now` mueve las hojas. */
export function paint(
  ctx: CanvasRenderingContext2D,
  plant: Segment[],
  elapsed: number,
  now: number,
  color = STEM,
) {
  ctx.lineCap = "round";
  ctx.strokeStyle = color;
  for (const s of plant) {
    const p = Math.min(1, (elapsed - s.start) / s.duration);
    if (p <= 0) continue;
    const ax = s.x + (s.cx - s.x) * p;
    const ay = s.y + (s.cy - s.y) * p;
    const bx = s.cx + (s.x2 - s.cx) * p;
    const by = s.cy + (s.y2 - s.cy) * p;
    ctx.lineWidth = Math.max(1.4, s.width);
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.quadraticCurveTo(ax, ay, ax + (bx - ax) * p, ay + (by - ay) * p);
    ctx.stroke();
  }

  ctx.fillStyle = LIME;
  ctx.beginPath();
  for (const { x2, y2, start, duration, leaf } of plant) {
    if (!leaf) continue;
    const p = Math.min(1, (elapsed - start - duration) / leaf.duration);
    if (p <= 0) continue;
    const sway = now ? Math.sin(now * 0.0014 + leaf.phase) : 0;
    const r = leaf.radius * (1 - (1 - p) ** 3) * (1 + 0.12 * sway);
    const c = Math.cos(leaf.angle + sway * 0.12);
    const s = Math.sin(leaf.angle + sway * 0.12);
    const length = r * 4.6;
    const half = r * 1.7;
    const mx = x2 + c * length * 0.45;
    const my = y2 + s * length * 0.45;
    ctx.moveTo(x2, y2);
    ctx.quadraticCurveTo(mx - s * half, my + c * half, x2 + c * length, y2 + s * length);
    ctx.quadraticCurveTo(mx + s * half, my - c * half, x2, y2);
  }
  ctx.fill();
}
