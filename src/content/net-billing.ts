export const NET_BILLING_CONTENT = {
  number: "04",
  title: "Net billing changed the maths.",
  intro:
    "In February 2026, Pakistan shifted residential solar from 1-to-1 net metering to net billing. What you use yourself is now worth several times more than what you export.",
  comparison: {
    gridLabel: "Grid price you pay: PKR 50+ per unit (many households)",
    gridRate: 50,
    exportLabel: "Export buyback: about PKR 11 per unit",
    exportRate: 11,
    takeaway:
      "Self-used solar replaces PKR 50+ grid units directly, while exported electricity earns roughly PKR 11 per unit. Right-sizing for your daytime consumption matters far more than over-sizing for export.",
    footnote:
      "Source: reported figures from Feb 2026 net-billing rules. Check NEPRA for current rates.",
  },
  estimator: {
    defaults: {
      monthlyUnitsKwh: 600,
      monthlyBillPkr: 30000,
      gridRatePkr: 50,
      exportRatePkr: 11,
      kwhPerKwMonth: 120,
      panelWatts: 550,
      selfUsePercent: 70,
    },
    bounds: {
      unitsMin: 100,
      unitsMax: 2000,
      billMin: 5000,
      billMax: 150000,
      selfUseMin: 20,
      selfUseMax: 100,
      yieldMin: 90,
      yieldMax: 150,
      gridRateMin: 25,
      gridRateMax: 85,
    },
    disclaimer:
      "Rough estimate only. Real sizing depends on your roof, shading, load and tariff. Installers' offers are the real numbers.",
    ctaLabel: "Get real offers for this size",
  },
} as const;
