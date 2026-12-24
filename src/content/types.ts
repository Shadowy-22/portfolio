import type { ProjectSlug, ShotId, TechGroupId } from "@/data/projects";

export type DetailBlock =
  | { title: string; paragraphs: string[] }
  | { title: string; items: string[] }
  | { image: ShotId; caption: string };

export type ProjectText = {
  name: string;
  /** Qué es, en pocas palabras: va en la lista de proyectos. */
  tagline: string;
  summary: string;
  intro: string;
  demoLabel?: string;
  blocks: DetailBlock[];
};

export type PathItem = {
  when: string;
  title: string;
  /** Aclaración debajo del título, por ejemplo a qué equivale. */
  note?: string;
  text: string;
  strength: string;
};

export type Content = {
  meta: { title: string; description: string };
  nav: { projects: string; path: string; tech: string; about: string; contact: string };
  ui: {
    skip: string;
    home: string;
    menu: string;
    language: string;
    all: string;
    fullstack: string;
    frontend: string;
    withDemo: string;
    filterProjects: string;
    featured: string;
    /** Usa {n} y {total}. */
    position: string;
    more: string;
    code: string;
    viewCode: string;
    prevShot: string;
    nextShot: string;
    play: string;
    pause: string;
    close: string;
    backHome: string;
    technologies: string;
  };
  hero: { role: string; text: string; cta: string };
  projectsIntro: string;
  shots: Record<ShotId, string>;
  projects: Record<ProjectSlug, ProjectText>;
  path: { intro: string; strengthLabel: string; items: PathItem[] };
  tech: { intro: string; groups: Record<TechGroupId, { title: string; text: string }> };
  about: {
    paragraphs: string[];
    location: [label: string, value: string];
    languagesLabel: string;
    /** El tramo del medio enlaza al certificado de inglés. */
    languages: [before: string, certified: string, after: string];
  };
  contact: { title: string; text: string; email: string };
  notFound: { title: string; text: string };
};
