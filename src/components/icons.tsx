import type { SVGProps } from "react";

const Icon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props} />
);
const Line = (props: SVGProps<SVGSVGElement>) => (
  <Icon fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props} />
);

export const LinkedInIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M3 9h4v12H3zM5 2.7a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM9.500 9h3.800v1.700c.6-1 1.900-2 3.900-2 3.900 0 4.800 2.400 4.800 5.900V21h-4v-5.700c0-1.500-.1-3.200-2.100-3.200s-2.400 1.500-2.400 3.100V21h-4z" />
  </Icon>
);
export const GitHubIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M12 .5A11.500 11.500 0 0 0 8.400 22.900c.6.1.8-.2.8-.6v-2c-3.200.7-3.900-1.500-3.900-1.500-.5-1.300-1.300-1.700-1.300-1.700-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.700 1.300 3.400 1 .1-.8.4-1.300.7-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0C17.200 4.800 18.200 5.100 18.200 5.100c.6 1.600.2 2.800.1 3.100.8.8 1.200 1.900 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.4.8 1.100.8 2.100v3.200c0 .3.2.7.8.6A11.500 11.500 0 0 0 12 .5z" />
  </Icon>
);
export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M2 5h20l-10 7.500zM2 7.500V19h20V7.500l-10 7.300z" />
  </Icon>
);
export const StarIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z" />
  </Icon>
);
export const PauseIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
  </Icon>
);
export const PlayIcon = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M6 3l15 9-15 9z" />
  </Icon>
);
export const ChevronIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M9 5l7 7-7 7" />
  </Line>
);
export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Line>
);
export const MenuIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M4 8h16M4 16h16" />
  </Line>
);
export const CheckIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M5 13l5 5L20 7" />
  </Line>
);
export const GlobeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line strokeWidth={1.8} {...p}>
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
  </Line>
);
