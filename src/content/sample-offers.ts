export interface SampleOffer {
  id: "offer-a" | "offer-b" | "offer-c";
  installerLabel: string;
  pricePkr: number;
  tag: string;
}

export type OfferRowKey =
  | "systemSize"
  | "panelBrand"
  | "inverterBrand"
  | "totalAndIncluded"
  | "netBillingPaperwork"
  | "warranty"
  | "installSchedule"
  | "paymentSchedule"
  | "aedbAndPec";

export interface SampleOfferRow {
  key: OfferRowKey;
  label: string;
  values: Record<SampleOffer["id"], string>;
}

export const SAMPLE_OFFERS_CONTENT = {
  number: "03",
  title: "Same fields. Real comparison.",
  intro:
    "Every installer fills in the same nine rows, so missing paperwork or shorter workmanship warranties stand out immediately.",
  sampleNotice: "Sample offers for illustration. Not real installers or prices.",
  toggleLabel: "Highlight differences",
  chooseActionLabel: "Choose this offer",
  chosenBadgeLabel: "Selected",
  chosenConfirmation:
    "In the real product, you'd now contact this installer directly. Deal and payment stay between you.",
  offers: [
    {
      id: "offer-a",
      installerLabel: "Sample Installer A",
      pricePkr: 850000,
      tag: "Lower upfront",
    },
    {
      id: "offer-b",
      installerLabel: "Sample Installer B",
      pricePkr: 950000,
      tag: "Balanced turnkey",
    },
    {
      id: "offer-c",
      installerLabel: "Sample Installer C",
      pricePkr: 1050000,
      tag: "Longer warranty",
    },
  ] satisfies SampleOffer[],
  rows: [
    {
      key: "systemSize",
      label: "System size & panel count",
      values: {
        "offer-a": "5.2 kW · 9 × 585W panels",
        "offer-b": "5.85 kW · 10 × 585W panels",
        "offer-c": "6.0 kW · 10 × 600W panels",
      },
    },
    {
      key: "panelBrand",
      label: "Panel brand & model",
      values: {
        "offer-a": "Longi Hi-MO 6 (585W N-Type)",
        "offer-b": "Jinko Tiger Neo (585W N-Type)",
        "offer-c": "Canadian Solar TOPBiHiKu6 (600W)",
      },
    },
    {
      key: "inverterBrand",
      label: "Inverter brand & model",
      values: {
        "offer-a": "Growatt 5kW On-Grid",
        "offer-b": "Sungrow 6kW On-Grid",
        "offer-c": "GoodWe 6kW Hybrid-Ready",
      },
    },
    {
      key: "totalAndIncluded",
      label: "Total price & what's included",
      values: {
        "offer-a":
          "PKR 850,000 — Panels, inverter, galvanized stand, 15m DC/AC cable",
        "offer-b":
          "PKR 950,000 — Turnkey setup, elevated L2 structure, earthing, SPD & breakers",
        "offer-c":
          "PKR 1,050,000 — Elevated structure, dual earthing, SPD, smart meter & 25m cable",
      },
    },
    {
      key: "netBillingPaperwork",
      label: "Net-billing paperwork",
      values: {
        "offer-a": "No — excluded (+PKR 35,000 if added)",
        "offer-b": "Yes — included (LESCO file & green meter follow-up)",
        "offer-c": "Yes — included (full LESCO & AEDB filing)",
      },
    },
    {
      key: "warranty",
      label: "Warranty (panels / inverter / work)",
      values: {
        "offer-a": "12 yr panels / 5 yr inverter / 1 yr workmanship",
        "offer-b": "15 yr panels / 5 yr inverter / 3 yr workmanship",
        "offer-c": "15 yr panels / 10 yr inverter / 5 yr workmanship",
      },
    },
    {
      key: "installSchedule",
      label: "Installation date & duration",
      values: {
        "offer-a": "Starts in 10 days · 2-day install",
        "offer-b": "Starts in 7 days · 2-day install",
        "offer-c": "Starts in 14 days · 3-day install",
      },
    },
    {
      key: "paymentSchedule",
      label: "Payment schedule",
      values: {
        "offer-a": "60% advance / 40% on commissioning",
        "offer-b": "50% material delivery / 40% install / 10% meter",
        "offer-c": "40% material delivery / 40% install / 20% net-billing live",
      },
    },
    {
      key: "aedbAndPec",
      label: "AEDB class & PEC engineer",
      values: {
        "offer-a": "AEDB C2 · PEC-registered engineer on file",
        "offer-b": "AEDB C2 · PEC-registered engineer on file",
        "offer-c": "AEDB C2 · PEC-registered engineer on file",
      },
    },
  ] satisfies SampleOfferRow[],
} as const;
