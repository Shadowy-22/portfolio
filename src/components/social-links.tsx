import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SocialLinks({ email }: { email: string }) {
  const links = [
    { name: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
    { name: "GitHub", href: site.github, Icon: GitHubIcon },
    ...(site.email ? [{ name: email, href: `mailto:${site.email}`, Icon: MailIcon }] : []),
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-4 md:gap-x-6">
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <a href={href} className="inline-flex min-h-12 items-center gap-2.5 font-semibold hover:text-lime">
            <Icon className="size-[22px] text-lime" />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
