import Image from "next/image";
import about from "@/assets/about.webp";
import portrait from "@/assets/portrait.webp";
import type { Content } from "@/content/types";
import { projects, techGroups } from "@/data/projects";
import { site } from "@/data/site";
import { Grove } from "./grove";
import { Hills } from "./hills";
import { ProjectViewer } from "./project-viewer";
import { SideBranches } from "./side-branches";
import { SocialLinks } from "./social-links";
import { Timeline } from "./timeline";
import { buttonPrimary, Prompt, SectionTitle } from "./ui";
import { Vine } from "./vine";

type Props = { content: Content };

/** "Sobre mí" pasa a "sobre-mi". */
const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-");

export function Hero({ content: { hero, contact } }: Props) {
  return (
    <section className="relative">
      <Vine />
      <div className="wrap relative grid items-center gap-x-[clamp(24px,5vw,72px)] gap-y-[50px] pt-16 pb-14 sm:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] sm:pt-[clamp(76px,12vh,104px)] sm:pb-[78px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="animate-enter">
          <Prompt className="mb-4">whoami</Prompt>
          <h1
            data-vine="text"
            className="text-[clamp(44px,5.6vw,80px)] leading-[0.98] font-extrabold tracking-[-0.045em]"
          >
            {site.name}
          </h1>
          <p className="mt-[18px] mb-2 text-[clamp(20px,2vw,25px)] font-[650] text-lime">{hero.role}</p>
          <p data-vine="text" className="max-w-[44ch] text-soft">
            {hero.text}
          </p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <a href="#proyectos" className={`${buttonPrimary} max-sm:w-full max-sm:justify-center`}>
              {hero.cta}
            </a>
            <SocialLinks email={contact.email} />
          </div>
        </div>
        <div
          data-vine="photo"
          className="mx-auto w-[210px] max-sm:order-first sm:w-[min(350px,100%,30vw,46svh)]"
        >
          <Image
            src={portrait}
            alt={site.name}
            preload
            sizes="(min-width: 1170px) 350px, (min-width: 640px) 30vw, 210px"
            className="aspect-[1/1.16] w-full animate-enter rounded-[36px] object-cover object-[50%_22%]"
          />
        </div>
      </div>
      <Hills to="surface" variant={0} />
    </section>
  );
}

export function Projects({ content }: Props) {
  const cards = projects.map((p) => {
    const { name, tagline, summary, demoLabel } = content.projects[p.slug];
    return { ...p, name, tagline, summary, demoLabel };
  });
  return (
    <section id="proyectos" className="bg-surface pt-[22px] pb-[26px]">
      <div className="wrap">
        <SectionTitle command={`git checkout ${slug(content.nav.projects)}`} intro={content.projectsIntro}>
          {content.nav.projects}
        </SectionTitle>
        <ProjectViewer projects={cards} ui={content.ui} shotNames={content.shots} />
      </div>
    </section>
  );
}

export function Path({ content: { nav, path } }: Props) {
  return (
    <section id="recorrido" className="wrap pt-7 pb-[26px]">
      <SectionTitle command="git log --graph" intro={path.intro}>
        {nav.path}
      </SectionTitle>
      <Timeline>
        {path.items.map((item, i) => (
          <li
            key={item.title}
            className="reveal xl:grid xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:items-center xl:gap-x-16"
          >
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-lime">
                {item.when}
                <span
                  aria-hidden="true"
                  className="rounded-md border border-line px-2 font-mono text-[14px] font-medium text-soft"
                >
                  {["main", "feat/servi", "feat/monitoreo", "feat/control-de-accesos"][i]}
                </span>
              </p>
              <h3 className="text-[clamp(24px,2.5vw,32px)] leading-[1.1] font-[720] tracking-[-0.03em]">
                {item.title}
              </h3>
              {item.note && <p className="mt-1.5 text-base font-[550]">{item.note}</p>}
              <p className="mt-2 max-w-[60ch] text-soft">{item.text}</p>
            </div>
            <p className="mt-2.5 max-w-[60ch] xl:mt-0 xl:border-l xl:border-line xl:pl-8">
              <b className="font-semibold text-lime xl:block">{path.strengthLabel}</b>{" "}
              <span className="xl:block xl:first-letter:uppercase">{item.strength}</span>
            </p>
          </li>
        ))}
      </Timeline>
    </section>
  );
}

export function Tech({ content: { nav, tech } }: Props) {
  return (
    <section id="tecnologias" className="bg-surface pt-7 pb-[26px]">
      <div className="wrap">
        <SectionTitle command={`tree ${slug(nav.tech)}/`} intro={tech.intro}>
          {nav.tech}
        </SectionTitle>
        <div className="grid gap-[clamp(28px,3vw,44px)] md:grid-cols-2 md:gap-y-0 xl:grid-cols-4">
          {techGroups.map(({ id, items }) => (
            <div key={id} className="reveal md:row-span-3 md:grid md:grid-rows-subgrid">
              <h3 className="text-[clamp(24px,2.5vw,32px)] leading-[1.1] font-[720] tracking-[-0.03em]">
                {tech.groups[id].title}
                <span aria-hidden="true" className="text-lime">
                  /
                </span>
              </h3>
              <p className="mt-2.5 text-soft">{tech.groups[id].text}</p>
              <ul className="mt-5 pl-2.5 md:max-xl:pb-9">
                {items.map(({ icon, name }) => (
                  <li key={icon} className="flex items-center gap-3.5 font-semibold tree-item">
                    {/* Los íconos son SVG locales: no hay nada que optimizar. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/icons/${icon}.svg`}
                      alt=""
                      width={28}
                      height={28}
                      className={`size-7 ${icon === "nextjs" ? "invert" : ""}`}
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ content: { nav, about: text } }: Props) {
  const [before, certified, after] = text.languages;
  return (
    <section
      id="sobre-mi"
      className="wrap relative grid items-start gap-x-[clamp(28px,6vw,80px)] gap-y-7 pt-7 pb-[26px] sm:grid-cols-[230px_1fr] sm:grid-rows-[auto_1fr] md:grid-cols-[300px_1fr]"
    >
      <SideBranches gap={230} className="inset-x-0 top-0 h-[330px] w-full sm:hidden" />
      <Image
        src={about}
        alt={site.name}
        sizes="300px"
        className="reveal relative h-[276px] w-[230px] rounded-[26px] object-cover object-[50%_25%] max-sm:justify-self-center md:h-[360px] md:w-[300px]"
      />
      <div className="reveal sm:col-start-2 sm:row-span-2 sm:row-start-1">
        <SectionTitle className="mb-[18px]" command={`cat ${slug(nav.about)}.md`}>
          {nav.about}
        </SectionTitle>
        {text.paragraphs.map((p) => (
          <p key={p} className="max-w-[60ch] text-[19px] not-first-of-type:mt-4">
            {p}
          </p>
        ))}
      </div>
      <dl className="reveal flex flex-wrap gap-x-12 gap-y-4 sm:flex-col sm:text-base">
        <div>
          <dt className="text-base text-soft">{text.location[0]}</dt>
          <dd className="font-[650]">{text.location[1]}</dd>
        </div>
        <div>
          <dt className="text-base text-soft">{text.languagesLabel}</dt>
          <dd className="font-[650] text-balance">
            {before}
            <a
              href={site.englishCertificate}
              className="whitespace-nowrap underline decoration-lime underline-offset-4 hover:text-lime"
            >
              {certified}
            </a>
            {after}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function Contact({ content: { contact } }: Props) {
  return (
    <footer id="contacto" className="relative overflow-hidden bg-surface pt-14 pb-[230px]">
      <Grove />
      <div className="wrap relative">
        <SectionTitle className="mb-3">{contact.title}</SectionTitle>
        <p className="max-w-[44ch] text-soft">{contact.text}</p>
        <div className="mt-7">
          <SocialLinks email={contact.email} />
        </div>
      </div>
    </footer>
  );
}
