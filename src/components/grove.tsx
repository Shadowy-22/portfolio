"use client";

import { useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/animate-canvas";
import { grow, paint, type Random, seeded, type Segment, STEM } from "@/lib/plants";

type Blade = { x: number; height: number; lean: number; phase: number; width: number };
type Firefly = { x: number; y: number; radius: number; phase: number; speed: number; roam: number };

/** Posición (0 a 1) y tamaño de cada árbol. */
const TREES = {
  small: [[0.12, 30], [0.38, 42], [0.66, 34], [0.9, 46]],
  large: [[0.5, 26], [0.58, 44], [0.68, 34], [0.77, 62], [0.88, 48], [0.96, 36]],
};

/** Cierre de la página: árboles que crecen, pasto y luciérnagas. */
export function Grove() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let height = 0;
    let trees: Segment[] = [];
    let grass: Blade[] = [];
    let fireflies: Firefly[] = [];

    return animateCanvas(ref.current!, {
      threshold: 0.35,
      build: (w, h) => {
        height = h;
        const random = seeded(5);
        const small = w < 820;
        trees = [];
        for (const [at, size] of small ? TREES.small : TREES.large) {
          const angle = -Math.PI / 2 + (random() - 0.5) * 0.2;
          grow(trees, random, [w * at, h + 4], angle, size, size * 0.13, random() * 500, size > 40 ? 5 : 4, {
            leaf: 0.6,
            aim: -Math.PI / 2,
            pull: 0.08,
          });
        }
        grass = plantGrass(random, w);
        fireflies = releaseFireflies(random, w, h, small);
      },
      draw: (ctx, elapsed, now) => {
        drawGrass(ctx, grass, height, now);
        paint(ctx, trees, elapsed, now);
        drawFireflies(ctx, fireflies, elapsed, now);
      },
    });
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}

function plantGrass(random: Random, width: number) {
  const blades: Blade[] = [];
  for (let x = 0; x < width; x += 5 + random() * 8) {
    const clump = 0.5 + 0.5 * Math.sin(x * 0.007) * Math.sin(x * 0.019);
    blades.push({
      x,
      height: 7 + clump * 20 + random() * 11,
      lean: (random() - 0.5) * 14,
      phase: x * 0.012,
      width: 1.3 + random() * 1.2,
    });
  }
  return blades;
}

function drawGrass(ctx: CanvasRenderingContext2D, grass: Blade[], ground: number, now: number) {
  ctx.strokeStyle = STEM;
  ctx.lineCap = "round";
  for (const { x, height, lean, phase, width } of grass) {
    const wind = Math.sin(now * 0.0011 + phase) * 3.5;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, ground + 2);
    ctx.quadraticCurveTo(x, ground - height * 0.55, x + lean + wind, ground - height);
    ctx.stroke();
  }
}

function releaseFireflies(random: Random, w: number, h: number, small: boolean): Firefly[] {
  return Array.from({ length: small ? 13 : 26 }, (_, i) => {
    // En pantallas grandes, algunas andan a la izquierda, por debajo del texto.
    const underText = !small && i % 6 === 0;
    const x = small ? 0.05 + random() * 0.9 : underText ? 0.04 + random() * 0.36 : 0.46 + random() * 0.52;
    const y = small ? 0.62 + random() * 0.32 : underText ? 0.8 + random() * 0.14 : 0.2 + random() * 0.7;
    return {
      x: w * x,
      y: h * y,
      radius: 1.6 + random() * 1.5,
      phase: random() * 6.283,
      speed: 0.6 + random() * 0.8,
      roam: 16 + random() * 34,
    };
  });
}

/** Cada una deambula y prende y apaga a su ritmo. */
function drawFireflies(ctx: CanvasRenderingContext2D, fireflies: Firefly[], elapsed: number, now: number) {
  const arrival = Math.min(1, Math.max(0, (elapsed - 900) / 1800));
  for (const { x, y, radius, phase, speed, roam } of fireflies) {
    const glow = Math.max(0, Math.sin(now * 0.0011 * speed + phase)) ** 1.5 * arrival;
    if (glow < 0.02) continue;
    const fx = x + Math.sin(now * 0.00027 * speed + phase) * roam + Math.sin(now * 0.0007 * speed + phase * 3) * 7;
    const fy = y + Math.cos(now * 0.00033 * speed + phase * 2) * roam * 0.55;
    const halo = ctx.createRadialGradient(fx, fy, 0, fx, fy, radius * 8);
    halo.addColorStop(0, `rgb(238 246 150 / ${0.5 * glow})`);
    halo.addColorStop(0.35, `rgb(214 236 120 / ${0.16 * glow})`);
    halo.addColorStop(1, "rgb(197 227 124 / 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(fx, fy, radius * 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = `rgb(250 252 205 / ${glow})`;
    ctx.beginPath();
    ctx.arc(fx, fy, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
}
