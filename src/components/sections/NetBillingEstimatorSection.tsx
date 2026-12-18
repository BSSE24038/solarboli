"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { NET_BILLING_CONTENT } from "@/content/net-billing";
import { cn, formatPkr } from "@/lib/utils";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/ui/animated-number";

function roundToHalfKw(value: number): number {
  return Math.max(1, Math.round(value * 2) / 2);
}

function formatKw(value: number): string {
  return Number.isInteger(value) ? `${value}` : value.toFixed(1);
}

export function NetBillingEstimatorSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { comparison, estimator } = NET_BILLING_CONTENT;
  const { defaults, bounds } = estimator;

  const [inputMode, setInputMode] = React.useState<"units" | "bill">("units");
  const [monthlyUnitsInput, setMonthlyUnitsInput] = React.useState<number>(
    defaults.monthlyUnitsKwh,
  );
  const [monthlyBillInput, setMonthlyBillInput] = React.useState<number>(
    defaults.monthlyBillPkr,
  );
  const [gridRatePkr, setGridRatePkr] = React.useState<number>(
    defaults.gridRatePkr,
  );
  const [kwhPerKwMonth, setKwhPerKwMonth] = React.useState<number>(
    defaults.kwhPerKwMonth,
  );
  const [selfUsePercent, setSelfUsePercent] = React.useState<number>(
    defaults.selfUsePercent,
  );
  const [assumptionsOpen, setAssumptionsOpen] = React.useState(false);

  const effectiveGridRate = Math.max(
    bounds.gridRateMin,
    Math.min(bounds.gridRateMax, gridRatePkr || defaults.gridRatePkr),
  );
  const effectiveYield = Math.max(
    bounds.yieldMin,
    Math.min(bounds.yieldMax, kwhPerKwMonth || defaults.kwhPerKwMonth),
  );

  const monthlyUnits =
    inputMode === "units"
      ? Math.max(bounds.unitsMin, Math.min(bounds.unitsMax, monthlyUnitsInput))
      : Math.max(
          bounds.unitsMin,
          Math.min(
            bounds.unitsMax,
            Math.round(monthlyBillInput / effectiveGridRate),
          ),
        );

  const rawMidKw = monthlyUnits / effectiveYield;
  const minKw = roundToHalfKw(rawMidKw * 0.85);
  const maxKw = Math.max(minKw + 0.5, roundToHalfKw(rawMidKw * 1.15));
  const suggestedMidKw = roundToHalfKw(rawMidKw);
  const roughPanels = Math.max(
    2,
    Math.round((suggestedMidKw * 1000) / defaults.panelWatts),
  );

  // Illustrative monthly value vs current estimated bill
  const estimatedGenerationKwh = suggestedMidKw * effectiveYield;
  const selfUsedUnits = estimatedGenerationKwh * (selfUsePercent / 100);
  const exportedUnits = Math.max(0, estimatedGenerationKwh - selfUsedUnits);
  const estimatedMonthlyValue =
    selfUsedUnits * effectiveGridRate +
    exportedUnits * defaults.exportRatePkr;
  const estimatedCurrentBill = monthlyUnits * effectiveGridRate;

  const exportBarPercent = (comparison.exportRate / comparison.gridRate) * 100;

  return (
    <section
      id="net-billing-estimator"
      aria-labelledby="net-billing-heading"
      className="border-b border-rule-strong bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={NET_BILLING_CONTENT.number}
          title={NET_BILLING_CONTENT.title}
          intro={NET_BILLING_CONTENT.intro}
          headingId="net-billing-heading"
        />

        {/* Part 1: Contrast graphic (Grid PKR 50+ vs Export PKR 11) */}
        <div className="mt-12 grid grid-cols-1 gap-8 border border-rule-strong bg-paper-elevated p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-ink">
                  {comparison.gridLabel}
                </span>
                <span className="tabular-nums-mono font-semibold text-terracotta">
                  PKR {comparison.gridRate}+ / kWh
                </span>
              </div>
              <div className="mt-2 h-5 w-full bg-paper-muted">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-terracotta"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-medium text-ink">
                  {comparison.exportLabel}
                </span>
                <span className="tabular-nums-mono font-semibold text-solar-ink">
                  ~PKR {comparison.exportRate} / kWh
                </span>
              </div>
              <div className="mt-2 h-5 w-full bg-paper-muted">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion ? 0 : 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    width: `${exportBarPercent}%`,
                    transformOrigin: "left",
                  }}
                  className="h-full bg-solar"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-rule pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm leading-relaxed text-ink">
              {comparison.takeaway}
            </p>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
              {comparison.footnote}
            </p>
          </div>
        </div>

        {/* Part 2: Interactive Estimator */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 border border-rule-strong bg-paper-elevated p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-3 border-b border-rule pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-editorial text-2xl text-forest dark:text-ink sm:text-3xl">
                  Size &amp; self-use estimator
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Adjust monthly consumption and daytime self-consumption.
                </p>
              </div>

              <button
                type="button"
                aria-pressed={inputMode === "bill"}
                onClick={() =>
                  setInputMode((prev) => (prev === "units" ? "bill" : "units"))
                }
                className={cn(
                  "min-h-11 shrink-0 cursor-pointer rounded-sm border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                  inputMode === "bill"
                    ? "border-forest bg-forest text-[#F6F3EC] dark:border-gold dark:bg-gold dark:text-[#0D1512]"
                    : "border-rule-strong bg-paper text-ink hover:bg-paper-muted",
                )}
              >
                {inputMode === "units"
                  ? "I only know my bill (PKR)"
                  : "Switch to units (kWh)"}
              </button>
            </div>

            {inputMode === "units" ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="estimator-units-number"
                    className="text-sm font-medium text-ink"
                  >
                    Monthly electricity units (kWh)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="estimator-units-number"
                      type="number"
                      min={bounds.unitsMin}
                      max={bounds.unitsMax}
                      step={10}
                      value={monthlyUnitsInput}
                      onChange={(e) =>
                        setMonthlyUnitsInput(
                          Number(e.target.value) || bounds.unitsMin,
                        )
                      }
                      className="tabular-nums-mono min-h-11 w-28 rounded-sm border border-rule-strong bg-paper px-3 py-2 text-right text-sm text-ink"
                    />
                    <span className="font-mono text-xs text-ink-muted">kWh</span>
                  </div>
                </div>
                <input
                  aria-label="Monthly electricity units slider"
                  type="range"
                  min={bounds.unitsMin}
                  max={bounds.unitsMax}
                  step={10}
                  value={Math.max(
                    bounds.unitsMin,
                    Math.min(bounds.unitsMax, monthlyUnitsInput),
                  )}
                  onChange={(e) => setMonthlyUnitsInput(Number(e.target.value))}
                  className="mt-2 h-11 w-full cursor-pointer accent-forest dark:accent-gold"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-ink-muted">
                  <span>{bounds.unitsMin} kWh</span>
                  <span>{bounds.unitsMax} kWh</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="estimator-bill-number"
                    className="text-sm font-medium text-ink"
                  >
                    Monthly electricity bill (PKR)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-ink-muted">PKR</span>
                    <input
                      id="estimator-bill-number"
                      type="number"
                      min={bounds.billMin}
                      max={bounds.billMax}
                      step={1000}
                      value={monthlyBillInput}
                      onChange={(e) =>
                        setMonthlyBillInput(
                          Number(e.target.value) || bounds.billMin,
                        )
                      }
                      className="tabular-nums-mono min-h-11 w-32 rounded-sm border border-rule-strong bg-paper px-3 py-2 text-right text-sm text-ink"
                    />
                  </div>
                </div>
                <input
                  aria-label="Monthly electricity bill slider"
                  type="range"
                  min={bounds.billMin}
                  max={bounds.billMax}
                  step={1000}
                  value={Math.max(
                    bounds.billMin,
                    Math.min(bounds.billMax, monthlyBillInput),
                  )}
                  onChange={(e) => setMonthlyBillInput(Number(e.target.value))}
                  className="mt-2 h-11 w-full cursor-pointer accent-forest dark:accent-gold"
                />
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                  <span>PKR 5,000</span>
                  <span>
                    Converted at PKR {effectiveGridRate}/unit ≈{" "}
                    <strong className="font-normal text-ink">
                      {monthlyUnits} kWh/mo
                    </strong>
                  </span>
                  <span>PKR 150,000</span>
                </div>
              </div>
            )}

            {/* Self-use share slider */}
            <div className="border-t border-rule pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="estimator-self-use"
                  className="text-sm font-medium text-ink"
                >
                  Share of solar output you use yourself
                </label>
                <span className="tabular-nums-mono text-sm font-semibold text-forest dark:text-ink">
                  {selfUsePercent}% self-used · {100 - selfUsePercent}% exported
                </span>
              </div>
              <input
                id="estimator-self-use"
                type="range"
                min={bounds.selfUseMin}
                max={bounds.selfUseMax}
                step={5}
                value={selfUsePercent}
                onChange={(e) => setSelfUsePercent(Number(e.target.value))}
                className="mt-2 h-11 w-full cursor-pointer accent-forest dark:accent-gold"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-ink-muted">
                <span>20% (away all day)</span>
                <span>70% typical</span>
                <span>100% (heavy daytime load)</span>
              </div>
            </div>

            {/* Collapsible "How we estimate" + editable assumptions */}
            <div className="border-t border-rule pt-4">
              <button
                type="button"
                aria-expanded={assumptionsOpen}
                aria-controls="how-we-estimate-panel"
                onClick={() => setAssumptionsOpen((prev) => !prev)}
                className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 text-left text-sm font-medium text-ink hover:text-forest dark:hover:text-ink"
              >
                <span>How we estimate (editable assumptions)</span>
                <ChevronDown
                  className={cn(
                    "size-4 text-ink-muted transition-transform duration-200",
                    assumptionsOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {assumptionsOpen && (
                <div
                  id="how-we-estimate-panel"
                  className="mt-3 space-y-4 border border-rule bg-paper p-4 text-xs leading-relaxed text-ink-muted"
                >
                  <p className="font-mono text-[11px] text-ink">
                    Suggested kW = {monthlyUnits} kWh ÷ {effectiveYield} kWh/kW/mo
                    = {rawMidKw.toFixed(2)} kW (±15% rounded to 0.5 kW).
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="assumption-yield"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-ink"
                      >
                        Lahore yield (kWh / kW / mo)
                      </label>
                      <input
                        id="assumption-yield"
                        type="number"
                        min={bounds.yieldMin}
                        max={bounds.yieldMax}
                        value={kwhPerKwMonth}
                        onChange={(e) =>
                          setKwhPerKwMonth(
                            Number(e.target.value) || defaults.kwhPerKwMonth,
                          )
                        }
                        className="tabular-nums-mono mt-1.5 min-h-11 w-full rounded-sm border border-rule-strong bg-paper-elevated px-3 py-2 text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="assumption-grid-rate"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-ink"
                      >
                        Assumed grid tariff (PKR / kWh)
                      </label>
                      <input
                        id="assumption-grid-rate"
                        type="number"
                        min={bounds.gridRateMin}
                        max={bounds.gridRateMax}
                        value={gridRatePkr}
                        onChange={(e) =>
                          setGridRatePkr(
                            Number(e.target.value) || defaults.gridRatePkr,
                          )
                        }
                        className="tabular-nums-mono mt-1.5 min-h-11 w-full rounded-sm border border-rule-strong bg-paper-elevated px-3 py-2 text-sm text-ink"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Estimator Results */}
          <div className="flex flex-col justify-between border border-rule-strong bg-paper-elevated p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Suggested ballpark system size
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-editorial text-[clamp(2.5rem,5vw,3.75rem)] leading-none text-forest dark:text-ink">
                  About{" "}
                  <span className="tabular-nums-mono">
                    <AnimatedNumber value={minKw} decimals={minKw % 1 ? 1 : 0} />
                    –
                    <AnimatedNumber value={maxKw} decimals={maxKw % 1 ? 1 : 0} />
                  </span>{" "}
                  kW
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-ink-muted">
                Roughly{" "}
                <span className="text-ink">
                  <AnimatedNumber value={roughPanels} /> × {defaults.panelWatts}W
                </span>{" "}
                panels (midpoint {formatKw(suggestedMidKw)} kW)
              </p>

              {/* Illustrative monthly value vs current bill */}
              <div className="mt-6 border-y border-rule-strong py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Monthly value illustration (not a promise)
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-ink-muted">Est. current bill</p>
                    <p className="tabular-nums-mono mt-1 text-lg font-semibold text-ink">
                      <AnimatedNumber
                        value={estimatedCurrentBill}
                        prefix="PKR "
                      />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">
                      Est. monthly solar value
                    </p>
                    <p className="tabular-nums-mono mt-1 text-lg font-semibold text-solar-ink">
                      <AnimatedNumber
                        value={estimatedMonthlyValue}
                        prefix="PKR "
                      />
                    </p>
                  </div>
                </div>
                <p className="mt-3 font-mono text-[11px] text-ink-muted">
                  {Math.round(selfUsedUnits)} kWh self-used × {formatPkr(effectiveGridRate)} +{" "}
                  {Math.round(exportedUnits)} kWh exported × PKR {defaults.exportRatePkr}
                </p>
              </div>

              <p className="mt-5 border-l-2 border-terracotta pl-3 text-xs leading-relaxed text-ink">
                {estimator.disclaimer}
              </p>
            </div>

            <div className="mt-7">
              <Button asChild size="lg" className="w-full justify-between">
                <Link href={`/request?kw=${formatKw(suggestedMidKw)}`}>
                  <span>{estimator.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
