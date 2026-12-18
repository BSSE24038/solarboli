export interface VerificationCheck {
  number: string;
  title: string;
  detail: string;
}

export const TRUST_CONTENT = {
  number: "05",
  title: "Trust, rules, and clear limits.",
  intro:
    "Homeowners shouldn't have to guess whether an installer is licensed, or worry about their phone number being sold to twenty call centers.",
  honestPilotNote:
    "Verification starts with the pilot. No installers are listed yet.",
  checksHeading: "What we check before an installer can reply",
  checks: [
    {
      number: "01",
      title: "AEDB certificate (Class C-1 / C-2 / C-3)",
      detail:
        "We verify active Alternative Energy Development Board certification and record the exact category on every offer.",
    },
    {
      number: "02",
      title: "PEC-registered engineer on file",
      detail:
        "Installers must provide a Pakistan Engineering Council registration number for technical sign-off.",
    },
    {
      number: "03",
      title: "Physical shop or office visit",
      detail:
        "During the Lahore pilot, we visit the business address in person before activating their account.",
    },
    {
      number: "04",
      title: "Yearly re-check of certificate and guarantee",
      detail:
        "Credentials and warranty commitments are scheduled for annual re-verification rather than checked once and forgotten.",
    },
  ] satisfies VerificationCheck[],
  rulesHeading: "Platform rules",
  rules: [
    "Maximum 3 installers can unlock any homeowner request.",
    "Your phone number is shared only with the installers who unlock your request.",
    "No sale or brokering of homeowner contact lists.",
    "No pay-to-rank or paid placement inside offer comparisons.",
    "Credit-back within 24 hours for invalid or unreachable requests.",
  ],
  dontDoHeading: "What we don't do",
  dontDoItems: [
    "No price guarantee",
    "No installation",
    "No financing",
    "No engineering design",
    "No warranty on the work",
    "We never hold your payment or sign your contract",
  ],
} as const;
