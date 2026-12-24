import Image from "next/image";
import type { ReactNode } from "react";
import type { Content } from "@/content/types";
import { type Project, type ShotId, shots } from "@/data/projects";
import { GitHubIcon } from "./icons";
import { buttonOutline, buttonPrimary, StackList } from "./ui";

/** Ficha completa: se usa dentro de la ventana y como página propia. */
export function ProjectDetail({ project, content }: { project: Project; content: Content }) {
  const text = content.projects[project.slug];
  return (
    <div className="grid gap-[30px] md:gap-9">
      <div>
        <p className="max-w-[58ch] text-[19px] leading-normal md:text-[21px]">{text.intro}</p>
        <div className="mt-[22px] flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo} className={buttonPrimary}>
              {text.demoLabel}
            </a>
          )}
          <a href={project.repo} className={buttonOutline}>
            <GitHubIcon className="size-[22px] text-lime" />
            {content.ui.viewCode}
          </a>
        </div>
      </div>

      <Shot id={project.shots[0]} alt={`${text.name}, ${content.shots[project.shots[0]]}`} />

      {text.blocks.map((block) =>
        "image" in block ? (
          <Shot key={block.image} id={block.image} alt="" caption={block.caption} />
        ) : (
          <Row key={block.title} title={block.title}>
            {"items" in block ? (
              <ul className="grid max-w-[62ch] gap-2">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[22px] before:absolute before:top-[0.62em] before:left-0.5 before:size-2 before:rounded-full before:bg-lime"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              block.paragraphs.map((p) => (
                <p key={p} className="max-w-[62ch] not-first:mt-3">
                  {p}
                </p>
              ))
            )}
          </Row>
        ),
      )}

      <Row title={content.ui.technologies}>
        <StackList items={project.stack} className="text-ink" />
      </Row>
    </div>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-9 gap-y-2 md:grid-cols-[210px_minmax(0,1fr)]">
      <h2 className="text-xl leading-[1.35] font-[650] tracking-[-0.015em] text-lime">{title}</h2>
      <div className="text-soft">{children}</div>
    </section>
  );
}

function Shot({ id, alt, caption }: { id: ShotId; alt: string; caption?: string }) {
  return (
    <figure>
      <Image
        src={shots[id]}
        alt={alt}
        sizes="(min-width: 1000px) 930px, 100vw"
        className="w-full rounded-2xl border border-line"
      />
      {caption && <figcaption className="mt-2.5 text-base text-soft">{caption}</figcaption>}
    </figure>
  );
}
