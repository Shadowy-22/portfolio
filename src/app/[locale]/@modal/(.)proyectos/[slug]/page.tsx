import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Modal } from "@/components/modal";
import { ProjectDetail } from "@/components/project-detail";
import { getContent } from "@/content";
import { findProject, projects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

/** La misma ficha, pero en una ventana cuando se abre desde la portada. */
export default async function ProjectModal({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const content = getContent(locale as Locale);
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <Modal title={content.projects[project.slug].name} closeLabel={content.ui.close}>
      <ProjectDetail project={project} content={content} />
    </Modal>
  );
}
