"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import { type Project, type ShotId, shots } from "@/data/projects";
import { Link, usePathname } from "@/i18n/navigation";
import { ChevronIcon, GitHubIcon, PauseIcon, PlayIcon, StarIcon } from "./icons";
import { buttonOutline, buttonPrimary, buttonSecondary, StackList } from "./ui";

export type ProjectCard = Project & { name: string; tagline: string; summary: string; demoLabel?: string };
type Labels = { ui: Content["ui"]; shotNames: Content["shots"] };
type Filter = "all" | "fullstack" | "frontend" | "demo";

const SECONDS_PER_SHOT = 5;

const matches = (project: ProjectCard, filter: Filter) =>
  filter === "all" || (filter === "demo" ? Boolean(project.demo) : project.kind === filter);

export function ProjectViewer({ projects, ui, shotNames }: Labels & { projects: ProjectCard[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [slug, setSlug] = useState(projects[0].slug);
  const listed = projects.filter((p) => matches(p, filter));
  const current = listed.find((p) => p.slug === slug) ?? listed[0];
  const position = ui.position
    .replace("{n}", String(listed.indexOf(current) + 1))
    .replace("{total}", String(listed.length));

  const filters: [Filter, string][] = [
    ["all", ui.all],
    ["fullstack", ui.fullstack],
    ["frontend", ui.frontend],
    ["demo", ui.withDemo],
  ];

  return (
    <>
      <div role="group" aria-label={ui.filterProjects} className="mb-[26px] flex flex-wrap gap-2">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className="min-h-11 rounded-full border border-line px-[18px] text-base font-semibold text-soft transition-colors hover:border-soft hover:text-ink aria-pressed:border-lime aria-pressed:bg-lime aria-pressed:text-lime-ink"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-[26px] md:grid-cols-[minmax(0,1fr)_336px]">
        <article className="@container overflow-hidden rounded-3xl border border-line bg-night max-md:order-1">
          <div className="flex min-h-14 items-center gap-2.5 px-[18px] text-base whitespace-nowrap text-soft md:px-6">
            <b className="font-semibold">{ui[current.kind]}</b>
            {current.featured && (
              // Si no entra todo en un renglón, la palabra baja, queda oculta y se ve solo la estrella.
              <span className="flex h-[1lh] min-w-0 flex-wrap gap-x-[7px] overflow-hidden font-[650] text-lime">
                <StarIcon className="h-[1lh] w-4" />
                <span>{ui.featured}</span>
              </span>
            )}
            <span className="ml-auto tabular-nums">{position}</span>
          </div>

          <Carousel key={current.slug} project={current} ui={ui} shotNames={shotNames} />

          <div className="px-[18px] pt-4 pb-6 md:px-6 md:pt-[18px] md:pb-7">
            <h3 className="text-[clamp(24px,2.5vw,32px)] leading-[1.1] font-[720] tracking-[-0.03em]">
              {current.name}
            </h3>
            <p className="mt-2.5 max-w-[64ch] text-soft">{current.summary}</p>
            <StackList items={current.stack} className="mt-4" />
            <div className="mt-[22px] flex flex-wrap items-center gap-3">
              {current.demo && (
                <a
                  href={current.demo}
                  className={`${buttonPrimary} @max-[500px]:px-[18px] @max-[380px]:w-full @max-[380px]:justify-center`}
                >
                  {current.demoLabel}
                </a>
              )}
              <Link
                href={`/proyectos/${current.slug}`}
                scroll={false}
                className={`${buttonSecondary} @max-[500px]:px-[18px] @max-[380px]:flex-1 @max-[380px]:justify-center`}
              >
                {ui.more}
              </Link>
              <a
                href={current.repo}
                aria-label={`${ui.viewCode}: ${current.name}`}
                title={ui.viewCode}
                className={`${buttonOutline} @max-[500px]:w-[50px] @max-[500px]:justify-center @max-[500px]:px-0`}
              >
                <GitHubIcon className="size-[22px] shrink-0 text-lime" />
                <span className="@max-[500px]:hidden">{ui.code}</span>
              </a>
            </div>
          </div>
        </article>

        <div className="top-24 grid gap-1.5 rounded-3xl border border-line bg-night p-3.5 md:sticky">
          {listed.map((p) => (
            <button
              key={p.slug}
              type="button"
              aria-pressed={p === current}
              onClick={() => setSlug(p.slug)}
              className="grid grid-cols-[64px_1fr_auto] items-center gap-3.5 rounded-[14px] border border-transparent p-2 text-left md:grid-cols-[92px_1fr_auto] md:py-3 transition-colors hover:bg-raised aria-pressed:border-lime aria-pressed:bg-raised"
            >
              <Image
                src={shots[p.shots[0]]}
                alt=""
                sizes="96px"
                className="h-[46px] w-16 rounded-lg object-cover object-left-top md:h-[70px] md:w-[92px]"
              />
              <span>
                <b className="block text-[17px] leading-tight font-[650]">{p.name}</b>
                <span className="block text-[15px] leading-snug text-soft">{p.tagline}</span>
              </span>
              {p.featured && <StarIcon className="size-4 text-lime" />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/** Capturas del proyecto: avanzan solas hasta que alguien las toca. */
function Carousel({ project, ui, shotNames }: Labels & { project: ProjectCard }) {
  const rail = useRef<HTMLDivElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = project.shots.length;
  const many = total > 1;
  const detailOpen = usePathname().startsWith("/proyectos/");
  const href = `/proyectos/${project.slug}`;

  // Arranca al entrar en pantalla, salvo que la persona haya pedido menos movimiento.
  useEffect(() => {
    if (!many || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        view.disconnect();
      },
      { threshold: 0.4 },
    );
    view.observe(rail.current!);
    return () => view.disconnect();
  }, [many]);

  const goTo = (n: number) => {
    const el = rail.current!;
    el.scrollTo({
      left: ((n + total) % total) * el.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  // Llena la barra de la captura actual y, al completarla, pasa a la siguiente.
  useEffect(() => {
    if (!playing || detailOpen) return;
    const bar = bars.current?.children[index] as HTMLElement | undefined;
    let progress = 0;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const passed = Math.min(100, now - last);
      last = now;
      if (!hovered.current) progress += passed / (SECONDS_PER_SHOT * 1000);
      bar?.style.setProperty("--progress", String(Math.min(1, progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else {
        const el = rail.current!;
        el.scrollTo({ left: ((index + 1) % total) * el.clientWidth, behavior: "smooth" });
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      bar?.style.removeProperty("--progress");
    };
  }, [playing, detailOpen, index, total]);

  const choose = (n: number) => {
    setPlaying(false);
    goTo(n);
  };

  return (
    <div
      onPointerEnter={(e) => (hovered.current = e.pointerType === "mouse")}
      onPointerLeave={() => (hovered.current = false)}
    >
      <div className="relative bg-raised">
        <div
          ref={rail}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          onPointerDown={() => setPlaying(false)}
          className="flex aspect-[16/10] snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto md:aspect-[16/8.5]"
        >
          {project.shots.map((id: ShotId, i) => (
            <Link
              key={id}
              href={href}
              scroll={false}
              tabIndex={-1}
              className="h-full w-full shrink-0 snap-start"
            >
              <Image
                src={shots[id]}
                alt={`${project.name}, ${shotNames[id]}`}
                sizes="(min-width: 1200px) 1040px, 100vw"
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                className="size-full object-cover object-left-top"
              />
            </Link>
          ))}
        </div>
        {many && (
          <>
            <ArrowButton
              label={ui.prevShot}
              onClick={() => choose(index - 1)}
              className="left-2.5 md:left-4 [&_svg]:rotate-180"
            />
            <ArrowButton
              label={ui.nextShot}
              onClick={() => choose(index + 1)}
              className="right-2.5 md:right-4"
            />
          </>
        )}
      </div>

      {many && (
        <div className="flex gap-2.5 px-[18px] pt-3.5 md:px-6">
          <div ref={bars} className="flex flex-1 items-start gap-2.5">
            {project.shots.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-current={i === index}
                onClick={() => choose(i)}
                className="min-h-11 flex-1 text-left text-base font-semibold text-soft hover:text-ink aria-[current=true]:text-ink"
              >
                <span className="mb-2 block h-1 overflow-hidden rounded-full bg-line">
                  <span
                    className="block h-full origin-left bg-lime"
                    style={{ transform: `scaleX(${i === index ? "var(--progress, 1)" : 0})` }}
                  />
                </span>
                {shotNames[id]}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={playing ? ui.pause : ui.play}
            onClick={() => setPlaying(!playing)}
            className="grid size-11 place-items-center text-soft hover:text-lime"
          >
            {playing ? <PauseIcon className="size-[18px]" /> : <PlayIcon className="size-[18px]" />}
          </button>
        </div>
      )}
    </div>
  );
}

function ArrowButton({
  label,
  onClick,
  className,
}: {
  label: string;
  onClick: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-night/85 hover:bg-night hover:text-lime md:size-12 ${className}`}
    >
      <ChevronIcon className="size-5" />
    </button>
  );
}
