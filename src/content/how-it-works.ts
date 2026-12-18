export type HowItWorksVisualId =
  | "buyer-posts"
  | "we-verify"
  | "installers-unlock"
  | "standard-offers"
  | "buyer-chooses"
  | "follow-up";

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  visualId: HowItWorksVisualId;
}

export const HOW_IT_WORKS_CONTENT = {
  number: "02",
  title: "How SolarBoli works",
  intro:
    "Six transparent steps from one homeowner request to an apples-to-apples choice.",
  persistentCaption:
    "Money moves only from installers to SolarBoli. We never touch your payment or sign your contract.",
  steps: [
    {
      number: "01",
      title: "Buyer posts",
      description:
        "You fill in one structured request in ~5 minutes—Lahore area, monthly bill, roof space, and timing.",
      visualId: "buyer-posts",
    },
    {
      number: "02",
      title: "We verify",
      description:
        "Our team checks the request on WhatsApp during working hours so installers only unlock real homeowner jobs.",
      visualId: "we-verify",
    },
    {
      number: "03",
      title: "Up to 3 installers unlock",
      description:
        "At most three verified installers spend one prepaid credit (PKR 2,000) to unlock your request details.",
      visualId: "installers-unlock",
    },
    {
      number: "04",
      title: "Standard offers",
      description:
        "Each installer replies in one fixed format—brands, total PKR price, paperwork, warranties, and install dates.",
      visualId: "standard-offers",
    },
    {
      number: "05",
      title: "Buyer chooses",
      description:
        "You compare all offers side by side, pick who you want to speak with, and handle the contract directly.",
      visualId: "buyer-chooses",
    },
    {
      number: "06",
      title: "Follow-up and rating",
      description:
        "After installation, we ask whether the project was signed and installed as quoted to keep installer quality honest.",
      visualId: "follow-up",
    },
  ] satisfies HowItWorksStep[],
} as const;
