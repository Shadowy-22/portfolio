import type { StaticImageData } from "next/image";
import appsalon from "@/assets/projects/appsalon.webp";
import appsalonResumen from "@/assets/projects/appsalon-resumen.webp";
import devwebcamp from "@/assets/projects/devwebcamp.webp";
import devwebcampElegir from "@/assets/projects/devwebcamp-elegir.webp";
import devwebcampPanel from "@/assets/projects/devwebcamp-panel.webp";
import devwebcampPase from "@/assets/projects/devwebcamp-pase.webp";
import garita from "@/assets/projects/garita.webp";
import historial from "@/assets/projects/historial.webp";
import panel from "@/assets/projects/panel.webp";
import usuarios from "@/assets/projects/usuarios.webp";

export const shots = {
  panel,
  garita,
  historial,
  usuarios,
  devwebcamp,
  "devwebcamp-elegir": devwebcampElegir,
  "devwebcamp-pase": devwebcampPase,
  "devwebcamp-panel": devwebcampPanel,
  appsalon,
  "appsalon-resumen": appsalonResumen,
} satisfies Record<string, StaticImageData>;

export type ShotId = keyof typeof shots;
export type ProjectSlug = "control-de-accesos" | "gestor-de-usuarios" | "devwebcamp" | "appsalon";
export type ProjectKind = "fullstack" | "frontend";

export type Project = {
  slug: ProjectSlug;
  kind: ProjectKind;
  featured?: boolean;
  stack: string[];
  shots: ShotId[];
  demo?: string;
  repo: string;
};

// Los textos de cada proyecto están en src/content.
export const projects: Project[] = [
  {
    slug: "control-de-accesos",
    kind: "fullstack",
    featured: true,
    stack: ["Java", "Spring Boot", "PostgreSQL", "React", "Docker"],
    shots: ["panel", "garita", "historial"],
    demo: "https://control-de-accesos-demo.vercel.app",
    repo: "https://github.com/Shadowy-22/control-de-accesos",
  },
  {
    slug: "devwebcamp",
    kind: "fullstack",
    stack: ["PHP", "MySQL", "JavaScript", "SASS"],
    shots: ["devwebcamp", "devwebcamp-elegir", "devwebcamp-pase", "devwebcamp-panel"],
    repo: "https://github.com/Shadowy-22/DevWebCamp_PHP_MVC",
  },
  {
    slug: "appsalon",
    kind: "fullstack",
    stack: ["PHP", "MySQL", "JavaScript", "SASS"],
    shots: ["appsalon", "appsalon-resumen"],
    repo: "https://github.com/Shadowy-22/APPSalon_MVC_PHP",
  },
  {
    slug: "gestor-de-usuarios",
    kind: "frontend",
    stack: ["React", "TypeScript", "Material UI"],
    shots: ["usuarios"],
    demo: "https://user-manager-front.vercel.app",
    repo: "https://github.com/Shadowy-22/user-manager-front",
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export type TechGroupId = "backend" | "frontend" | "infrastructure" | "tools";

export const techGroups: { id: TechGroupId; items: { icon: string; name: string }[] }[] = [
  {
    id: "backend",
    items: [
      { icon: "java", name: "Java" },
      { icon: "spring", name: "Spring Boot" },
      { icon: "postgresql", name: "PostgreSQL" },
      { icon: "php", name: "PHP" },
    ],
  },
  {
    id: "frontend",
    items: [
      { icon: "react", name: "React" },
      { icon: "nextjs", name: "Next.js" },
      { icon: "typescript", name: "TypeScript" },
      { icon: "tailwindcss", name: "Tailwind CSS" },
    ],
  },
  {
    id: "infrastructure",
    items: [
      { icon: "docker", name: "Docker" },
      { icon: "nginx", name: "nginx" },
      { icon: "linux", name: "Linux" },
      { icon: "git", name: "Git" },
    ],
  },
  {
    id: "tools",
    items: [
      { icon: "junit", name: "JUnit" },
      { icon: "postman", name: "Postman" },
      { icon: "trello", name: "Trello" },
      { icon: "figma", name: "Figma" },
    ],
  },
];
