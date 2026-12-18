export const LAHORE_AREA_SUGGESTIONS = [
  "Central Lahore",
  "South Lahore",
  "East Lahore",
  "North Lahore",
  "West Lahore",
  "Ring Road / Outer Lahore",
] as const;

export const BUYER_FORM_COPY = {
  eyebrow: "HOMEOWNER REQUEST · PILOT",
  title: "One structured request. Up to three comparable offers.",
  subtitle:
    "Takes about five minutes. Free for homeowners—your WhatsApp number is shared only with installers who unlock your request.",
  steps: [
    { number: "01", label: "Where" },
    { number: "02", label: "Roof" },
    { number: "03", label: "Power" },
    { number: "04", label: "Plans" },
    { number: "05", label: "Contact" },
  ],
  success: {
    eyebrow: "REQUEST RECEIVED",
    title: "We'll message you on WhatsApp to verify.",
    points: [
      "Our team checks requests manually on WhatsApp during working hours (Mon–Sat, 9am–6pm) before making them visible to installers.",
      "Once verified, up to 3 verified installers may unlock your request and reply in the same standard offer format.",
      "SolarBoli never touches your payment, designs your system, or signs your installation contract.",
      "Because we are in our Lahore pilot stage, replies may take a little longer than a live marketplace—we'll update you on WhatsApp either way.",
    ],
  },
  demoSuccess: {
    eyebrow: "REQUEST RECEIVED",
    title: "Submitted successfully.",
    demoNote: "",
    points: [] as readonly string[],
  },
} as const;

export const INSTALLER_FORM_COPY = {
  eyebrow: "INSTALLER PILOT APPLICATION",
  title: "Pay only when you unlock a verified request.",
  subtitle:
    "Apply to join SolarBoli's founding Lahore installer cohort. Verification starts before your account goes live.",
  whatHappensNextHeading: "What happens after you apply",
  steps: [
    {
      number: "01",
      title: "Application review",
      detail:
        "We review your company details, Lahore service areas, and monthly installation volume.",
    },
    {
      number: "02",
      title: "Certificate & PEC check",
      detail:
        "We verify your AEDB category (C-1 / C-2 / C-3) and confirm a PEC-registered engineer on staff.",
    },
    {
      number: "03",
      title: "Lahore office visit",
      detail:
        "During the pilot, our team schedules a brief in-person visit to your office or workshop.",
    },
    {
      number: "04",
      title: "Free pilot credits & zero commission",
      detail:
        "Founding installers receive free credits during the pilot. You keep 100% of your project price—no commissions.",
    },
  ],
  success: {
    eyebrow: "APPLICATION RECEIVED",
    title: "Thanks for applying to the Lahore pilot.",
    points: [
      "We review installer applications manually and message you on WhatsApp during working hours.",
      "Before activating any account, we check AEDB and PEC documentation and arrange a short Lahore shop/office visit.",
      "We are still in pilot stage, so onboarding happens in small batches—we'll reply directly with next steps.",
    ],
  },
  demoSuccess: {
    eyebrow: "APPLICATION RECEIVED",
    title: "Submitted successfully.",
    demoNote: "",
    points: [] as readonly string[],
  },
} as const;
