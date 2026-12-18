export interface HeroFactItem {
  label: string;
  hideOnMobile?: boolean;
}

export const HERO_COPY = {
  eyebrow: "PILOT OPENING IN LAHORE",
  headlineLine1: "One request.",
  headlineItalicWord: "Comparable",
  headlineLine2Rest: " solar offers.",
  subcopy:
    "Stop calling five shops. Post one request, get up to three verified installers' offers in the same format, and choose.",
  primaryCta: {
    label: "Get comparable quotes",
    href: "/request",
  },
  secondaryCta: {
    label: "For installers",
    href: "/installers",
  },
  factsStripLabel: "Policy & model facts",
  factsStrip: [
    { label: "PKR 11 / unit export buyback" },
    { label: "PKR 50+ / unit grid price" },
    { label: "3 max installers per request", hideOnMobile: true },
  ] satisfies HeroFactItem[],
} as const;
