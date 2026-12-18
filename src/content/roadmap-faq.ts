export interface RoadmapPhase {
  phase: string;
  status: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ROADMAP_FAQ_CONTENT = {
  number: "07",
  title: "Where this goes, and honest answers.",
  intro:
    "We are starting small in Lahore to verify the workflow before building automated software.",
  roadmapHeading: "Pilot roadmap",
  phases: [
    {
      phase: "Phase 1",
      status: "Planned",
      title: "Lahore pilot",
      description:
        "Structured request form, manual WhatsApp verification, and standardized comparison sheets for early Lahore homeowners.",
    },
    {
      phase: "Phase 2",
      status: "Planned",
      title: "Lahore housing societies",
      description:
        "Public launch in a few Lahore housing societies before expanding citywide.",
    },
    {
      phase: "Phase 3",
      status: "Planned",
      title: "Batteries, commercial & other cities",
      description:
        "Expand structured quotes to hybrid battery storage, small commercial rooftops, and additional Pakistani cities.",
    },
  ] satisfies RoadmapPhase[],
  faqHeading: "Frequently asked questions",
  faqs: [
    {
      id: "is-it-free",
      question: "Is it free for me?",
      answer:
        "Yes. Homeowners never pay SolarBoli. Only verified installers pay a flat unlock credit when they choose to reply to your request.",
    },
    {
      id: "phone-number",
      question: "What happens to my phone number?",
      answer:
        "First, our team messages you on WhatsApp to confirm your request is genuine. After that, your number is shared only with the up to three verified installers who unlock your request—never sold to third parties.",
    },
    {
      id: "do-you-install",
      question: "Do you install the system?",
      answer:
        "No. SolarBoli does not install hardware, design engineering drawings, offer financing, guarantee prices, or hold your money. You choose an installer and sign your contract directly with them.",
    },
    {
      id: "net-billing",
      question: "How does net billing affect me?",
      answer:
        "Under the Feb 2026 net-billing rules, exported units are credited at roughly PKR 11/unit while grid electricity often costs PKR 50+/unit. Sizing for what your home uses during the day matters more than exporting surplus.",
    },
    {
      id: "verify-installers",
      question: "How do you verify installers?",
      answer:
        "Before an installer can reply during the pilot, we check their AEDB certificate class, record their PEC-registered engineer, visit their Lahore shop or office, and plan annual re-checks.",
    },
    {
      id: "fewer-than-two",
      question: "What if I get fewer than two offers?",
      answer:
        "Because we are opening a pilot in Lahore, supply is limited at first. If fewer than two installers unlock your request within 48 hours, we will tell you clearly on WhatsApp so you are not left waiting.",
    },
    {
      id: "registered-company",
      question: "Are you a registered company?",
      answer:
        "Not yet. SolarBoli is a student-founded project built at Information Technology University (ITU), Lahore, currently at the pilot stage. Formal company registration is planned as the pilot proves out.",
    },
  ] satisfies FaqItem[],
} as const;
