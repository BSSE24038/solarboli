export interface ProblemPoint {
  id: string;
  heading: string;
  body: string;
}

export interface MessyQuoteCard {
  id: string;
  shopName: string;
  channelLabel: string;
  sizeText: string;
  equipmentText: string;
  priceText: string;
  termsText: string;
  warrantyText: string;
  warrantyMissing?: boolean;
  rotationDeg: number;
  offsetX: number;
  offsetY: number;
}

export const PROBLEM_CONTENT = {
  number: "01",
  title: "What buyers get today",
  intro:
    "Homeowners in Lahore usually ask four or five contacts for WhatsApp quotes and end up with four apples-to-oranges messages.",
  points: [
    {
      id: "no-standard-format",
      heading: "No standard format",
      body: "One shop quotes by kilowatt, another by panel count. Some include DC wiring, breakers, and earthing; others add them on site after work starts.",
    },
    {
      id: "verification-gap",
      heading: "Can't tell certified from shopfront",
      body: "AEDB category, PEC engineer sign-off, and real warranty backing rarely appear in a chat quote—so buyers default to whoever sounds confident.",
    },
    {
      id: "net-billing-confusion",
      heading: "Net billing changed the math",
      body: "Since Pakistan moved from net metering to net billing in Feb 2026 (~PKR 11/unit export vs PKR 50+ grid units), oversized guesses no longer pay back the same way.",
    },
  ] satisfies ProblemPoint[],
  pileCaption: "Illustrative examples — fictional shop quotes",
  cards: [
    {
      id: "quote-1",
      shopName: "Al-Fajr Solar Traders",
      channelLabel: "WhatsApp text",
      sizeText: "5kW full setup",
      equipmentText: "Good Tier-1 brand panels + hybrid inverter",
      priceText: "PKR 820,000",
      termsText: "Price negotiable. Net metering file extra.",
      warrantyText: "1 yr service (verbal)",
      rotationDeg: -4,
      offsetX: -14,
      offsetY: 6,
    },
    {
      id: "quote-2",
      shopName: "BrightSun Electric",
      channelLabel: "Paper slip",
      sizeText: "5 kilowatt system",
      equipmentText: "10 panels × 550W, standard structure",
      priceText: "PKR 9,60,000",
      termsText: "Includes inverter + frame. Cash on delivery.",
      warrantyText: "10 / 5 yrs (unspecified)",
      rotationDeg: 4.5,
      offsetX: 18,
      offsetY: -8,
    },
    {
      id: "quote-3",
      shopName: "Lahore Solar Point",
      channelLabel: "Voice-note summary",
      sizeText: "10 panels package",
      equipmentText: "585W + 6kW box, cable up to 15m",
      priceText: "PKR 1,140,000",
      termsText: "Earthing & breaker box charged separately.",
      warrantyText: "Warranty: not written",
      warrantyMissing: true,
      rotationDeg: -2.5,
      offsetX: -8,
      offsetY: 14,
    },
    {
      id: "quote-4",
      shopName: "Kareem Energy Works",
      channelLabel: "PDF screenshot",
      sizeText: "5.5 kW on-grid",
      equipmentText: "A-grade import panels + smart inverter",
      priceText: "PKR 785,000",
      termsText: "Excludes green meter paperwork & L2 stand.",
      warrantyText: "Manufacturer warranty only",
      rotationDeg: 3.5,
      offsetX: 12,
      offsetY: 10,
    },
  ] satisfies MessyQuoteCard[],
} as const;
