export interface InstallerBullet {
  label: string;
  detail: string;
}

export interface UnitEconomicsRow {
  metric: string;
  value: string;
  note: string;
}

export const INSTALLERS_CONTENT = {
  number: "06",
  title: "Pay for a real request, not for a promise.",
  intro:
    "Installers only spend a credit after we verify the homeowner is real on WhatsApp—and you never compete against ten shops on the same lead.",
  howCreditsWorkHeading: "How installer credits work",
  creditBullets: [
    {
      label: "PKR 2,000 per unlock",
      detail: "Pilot pricing per verified request (subject to change after pilot).",
    },
    {
      label: "Packs of 5 or 10 credits",
      detail: "First credits are free for founding installers joining the Lahore pilot.",
    },
    {
      label: "24-hour invalid request refund",
      detail: "Credit returned within 24h if the buyer is unreachable or details are invalid.",
    },
    {
      label: "Zero commission on the sale",
      detail: "You keep 100% of your project margin and contract directly with the homeowner.",
    },
    {
      label: "No exclusive territories",
      detail: "Open to verified Lahore installers serving residential areas.",
    },
    {
      label: "Capped at 3 installers per request",
      detail: "Once three installers unlock a request, it closes immediately.",
    },
  ] satisfies InstallerBullet[],
  economicsHeading: "Unit economics model",
  economicsSublabel: "Planning assumptions to be tested in the pilot.",
  economicsRows: [
    {
      metric: "Average unlocks per request",
      value: "2.6",
      note: "Out of a hard cap of 3 installers",
    },
    {
      metric: "Unlocks to win 1 project",
      value: "~8.7",
      note: "Assuming 30% of unlocked requests convert",
    },
    {
      metric: "Unlock cost per project won",
      value: "~PKR 18,700",
      note: "Planning estimate across pilot unlocks",
    },
    {
      metric: "Share of a PKR 900,000 project",
      value: "~2.0%",
      note: "Versus sales commissions or unverified ad spend",
    },
  ] satisfies UnitEconomicsRow[],
  ctaLabel: "Apply as an installer",
  ctaHref: "/installers",
} as const;
