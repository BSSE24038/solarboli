export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const SITE_CONFIG = {
  name: "SolarBoli",
  tagline: "One request. Comparable solar offers.",
  pilotNotice: "Pilot opening in Lahore",
  contactEmail: "hello@solarboli.pk",
  city: "Lahore, Pakistan",
  originCredit: "Built by students at Information Technology University, Lahore",
  honestDisclosure:
    "Pre-launch pilot. SolarBoli does not install systems, provide engineering stamps, guarantee prices, offer financing, or hold customer payments.",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Net billing", href: "/net-billing" },
  { label: "For installers", href: "/#for-installers" },
  { label: "FAQ", href: "/#faq" },
];

export const HEADER_CTA = {
  label: "Get comparable quotes",
  href: "/request",
} as const;

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "For homeowners",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Sample offer comparison", href: "/#offer-demo" },
      { label: "Net billing estimator", href: "/#net-billing-estimator" },
      { label: "Net billing guide", href: "/net-billing" },
      { label: "Get comparable quotes", href: "/request" },
    ],
  },
  {
    heading: "For installers",
    links: [
      { label: "How installer unlocks work", href: "/#for-installers" },
      { label: "Verification standards", href: "/#trust" },
      { label: "Join as an installer", href: "/installers" },
    ],
  },
  {
    heading: "Project & legal",
    links: [
      { label: "Frequently asked questions", href: "/#faq" },
      { label: "Privacy policy (draft)", href: "/privacy" },
      { label: "Terms of use (draft)", href: "/terms" },
      { label: SITE_CONFIG.contactEmail, href: `mailto:${SITE_CONFIG.contactEmail}` },
    ],
  },
];
