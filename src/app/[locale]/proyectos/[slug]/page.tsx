import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ProjectDetail } from "@/components/project-detail";
import { Dot } from "@/components/ui";
import { getContent } from "@/content";
import { findProject, projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/alternates";

type Props = PageProps<"/[locale]/proyectos/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const { name, summary } = getContent(locale as Locale).projects[project.slug];
  return { title: name, description: summary, alternates: alternates(locale as Locale, `/proyectos/${slug}`) };
}

/** La ficha como página propia, para quien llega con el enlace directo. */
export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const content = getContent(locale as Locale);
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <main id="contenido" className="wrap max-w-[1000px] pt-8 pb-20">
      <Link href="/#proyectos" className="inline-flex min-h-11 items-center font-semibold text-soft hover:text-lime">
        ← {content.ui.backHome}
      </Link>
      <h1 className="mt-4 mb-6 text-[clamp(38px,5vw,64px)] leading-none font-[780] tracking-[-0.04em]">
        {content.projects[project.slug].name}
        <Dot />
      </h1>
      <ProjectDetail project={project} content={content} />
    </main>
  );
}
