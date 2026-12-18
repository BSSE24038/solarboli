export const NET_BILLING_GUIDE_CONTENT = {
  eyebrow: "GUIDE · PAKISTAN SOLAR POLICY",
  title: "Net billing in Lahore: what changed and what to ask.",
  subtitle:
    "A plain-language summary of the February 2026 move from net metering to net billing, and why rooftop sizing changed with it.",
  lastReviewed: "Last reviewed: [to be updated by team]",
  sourceNotice:
    "Figures reported in the press and secondary sources. Check NEPRA and official notifications before deciding.",
  whatChanged: [
    "Net metering was replaced by net billing, with the NEPRA Prosumer Regulations 2026 notified on 9 Feb 2026 (reported).",
    "Exported units are bought back at about PKR 11 per unit, while grid prices are above PKR 50 per unit for many households.",
    "The reported contract length is five years, end to end.",
    "Reported effect: typical payback stretched from about 2–3 years to about 3–5 years (secondary source; estimates vary).",
    "Sales tax on solar panels is 10% now; an increase to 18% was considered for FY2026–27, with the final outcome not confirmed by us.",
  ],
  whyItMatters: [
    "Under net billing, every solar unit you consume directly in your home offsets a grid unit priced above PKR 50 for many households.",
    "Any surplus unit exported to the grid is credited at roughly PKR 11 per unit—so self-used solar is worth several times more than exported solar.",
    "Because exports earn less than before, matching system size to daytime household load—and weighing whether a hybrid setup with batteries fits your usage—matters much more than over-sizing a rooftop purely for export.",
  ],
  questionsToAsk: [
    {
      number: "01",
      question: "What monthly consumption and daytime usage did you base this system size on?",
      note: "Ask the installer to explain why they recommended a specific kW rather than a one-size package.",
    },
    {
      number: "02",
      question: "What exact panel brand, wattage, and cell model are included?",
      note: "Written model numbers let you check datasheets and warranty terms across offers.",
    },
    {
      number: "03",
      question: "What exact inverter brand, model, and capacity are quoted?",
      note: "Confirm whether the inverter is on-grid or hybrid-ready if you plan to add batteries later.",
    },
    {
      number: "04",
      question: "Is the net-billing application and LESCO paperwork included in the total price?",
      note: "Some quotes omit green-meter filing, earthing, or inspection fees and charge them separately later.",
    },
    {
      number: "05",
      question: "Who handles the LESCO file submission and follow-up?",
      note: "Clarify whether the installer manages all utility visits or expects you to visit LESCO offices yourself.",
    },
    {
      number: "06",
      question: "What are the separate warranties for panels, inverter, and installation workmanship?",
      note: "Manufacturer warranties cover hardware defects; workmanship warranty covers wiring, mounting, and roof leaks.",
    },
    {
      number: "07",
      question: "What is the exact milestone payment schedule?",
      note: "Avoid paying the full total upfront; tie payments to delivery, installation completion, and net-billing filing.",
    },
    {
      number: "08",
      question: "Which AEDB class do you hold, and which PEC-registered engineer signs off?",
      note: "Both matter for LESCO net-billing compliance and accountability.",
    },
  ],
} as const;
