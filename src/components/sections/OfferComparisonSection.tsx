"use client";

import * as React from "react";
import { Check } from "lucide-react";
import {
  SAMPLE_OFFERS_CONTENT,
  type SampleOffer,
} from "@/content/sample-offers";
import { cn, formatPkr } from "@/lib/utils";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function OfferComparisonSection() {
  const [highlightDiffs, setHighlightDiffs] = React.useState(false);
  const [selectedOfferId, setSelectedOfferId] = React.useState<
    SampleOffer["id"] | null
  >(null);

  const selectedOffer = SAMPLE_OFFERS_CONTENT.offers.find(
    (offer) => offer.id === selectedOfferId,
  );

  return (
    <section
      id="offer-demo"
      aria-labelledby="offer-demo-heading"
      className="border-b border-rule-strong bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={SAMPLE_OFFERS_CONTENT.number}
          title={SAMPLE_OFFERS_CONTENT.title}
          intro={SAMPLE_OFFERS_CONTENT.intro}
          headingId="offer-demo-heading"
        />

        {/* Sample label & controls bar */}
        <div className="mt-10 flex flex-col gap-4 border-y border-rule-strong py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-terracotta">
            {SAMPLE_OFFERS_CONTENT.sampleNotice}
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={highlightDiffs}
            onClick={() => setHighlightDiffs((prev) => !prev)}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center justify-between gap-3 self-start rounded-sm border px-4 py-2 text-sm font-medium transition-colors sm:self-auto",
              highlightDiffs
                ? "border-forest bg-forest text-[#F6F3EC] dark:border-gold dark:bg-gold dark:text-[#0D1512]"
                : "border-rule-strong bg-paper-elevated text-ink hover:bg-paper-muted",
            )}
          >
            <span>{SAMPLE_OFFERS_CONTENT.toggleLabel}</span>
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex h-5 w-9 items-center rounded-full border p-0.5 transition-colors",
                highlightDiffs
                  ? "justify-end border-gold/80 bg-gold/25 dark:border-[#0D1512]/40 dark:bg-[#0D1512]/20"
                  : "justify-start border-rule-strong bg-paper-muted",
              )}
            >
              <span
                className={cn(
                  "block size-3.5 rounded-full",
                  highlightDiffs
                    ? "bg-gold dark:bg-[#0D1512]"
                    : "bg-ink-muted",
                )}
              />
            </span>
          </button>
        </div>

        {/* Selected offer live confirmation */}
        <div aria-live="polite" className="mt-4 min-h-[2.75rem]">
          {selectedOffer ? (
            <div className="flex flex-col gap-2 border border-forest bg-forest/[0.06] px-4 py-3 text-sm text-ink dark:border-gold dark:bg-gold/[0.08] sm:flex-row sm:items-center sm:justify-between">
              <p>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-forest dark:text-ink">
                  {selectedOffer.installerLabel} ({formatPkr(selectedOffer.pricePkr)}):{" "}
                </span>
                {SAMPLE_OFFERS_CONTENT.chosenConfirmation}
              </p>
              <button
                type="button"
                onClick={() => setSelectedOfferId(null)}
                className="link-underline min-h-11 shrink-0 self-start font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink sm:self-center"
              >
                Clear selection
              </button>
            </div>
          ) : (
            <p className="py-2 font-mono text-xs text-ink-muted">
              Select any column header below to preview choosing an offer.
            </p>
          )}
        </div>

        {/* Horizontal scroll container with sticky first column */}
        <p className="mt-2 font-mono text-[11px] text-ink-muted lg:hidden">
          Swipe horizontally to compare all three columns →
        </p>
        <div className="relative mt-2 border border-rule-strong bg-paper-elevated">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <caption className="sr-only">
                {SAMPLE_OFFERS_CONTENT.sampleNotice}
              </caption>
              <thead>
                <tr className="border-b border-rule-strong bg-paper-muted/60">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-36 border-r border-rule-strong bg-paper-muted px-3 py-4 align-bottom font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted shadow-[6px_0_12px_-10px_rgba(25,28,26,0.28)] sm:w-48 sm:px-4 lg:w-56 lg:shadow-none"
                  >
                    Specification
                  </th>
                  {SAMPLE_OFFERS_CONTENT.offers.map((offer) => {
                    const isSelected = selectedOfferId === offer.id;
                    return (
                      <th
                        key={offer.id}
                        scope="col"
                        className={cn(
                          "border-r border-rule p-0 align-top last:border-r-0",
                          isSelected &&
                            "ring-2 ring-inset ring-forest dark:ring-gold bg-forest/[0.05] dark:bg-gold/[0.08]",
                        )}
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setSelectedOfferId((prev) =>
                              prev === offer.id ? null : offer.id,
                            )
                          }
                          className="flex min-h-[5.5rem] w-full cursor-pointer flex-col items-start justify-between gap-2 p-4 text-left transition-colors hover:bg-forest/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                        >
                          <div className="flex w-full flex-wrap items-center justify-between gap-1.5">
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                              {offer.installerLabel}
                            </span>
                            {isSelected ? (
                              <span className="inline-flex items-center gap-1 bg-forest px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F6F3EC] dark:bg-gold dark:text-[#0D1512]">
                                <Check className="size-3" aria-hidden="true" />
                                {SAMPLE_OFFERS_CONTENT.chosenBadgeLabel}
                              </span>
                            ) : (
                              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-solar-ink">
                                {offer.tag}
                              </span>
                            )}
                          </div>

                          <div className="flex w-full items-baseline justify-between gap-2">
                            <span className="tabular-nums-mono text-lg font-semibold text-forest dark:text-ink">
                              {formatPkr(offer.pricePkr)}
                            </span>
                            <span className="font-mono text-[11px] underline decoration-rule-strong underline-offset-4 text-ink-muted">
                              {isSelected
                                ? "Selected"
                                : SAMPLE_OFFERS_CONTENT.chooseActionLabel}
                            </span>
                          </div>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-rule">
                {SAMPLE_OFFERS_CONTENT.rows.map((row) => {
                  const uniqueCount = new Set(Object.values(row.values)).size;
                  const isDifferent = uniqueCount > 1;
                  const dimIdentical = highlightDiffs && !isDifferent;
                  const highlightRow = highlightDiffs && isDifferent;

                  return (
                    <tr
                      key={row.key}
                      className={cn(
                        "transition-colors hover:bg-paper-muted/35",
                        highlightRow && "bg-gold/[0.08]",
                        dimIdentical && "opacity-45",
                      )}
                    >
                      <th
                        scope="row"
                        className={cn(
                          "sticky left-0 z-10 border-r border-rule-strong bg-paper-elevated px-3 py-4 align-top text-xs font-medium text-ink shadow-[6px_0_12px_-10px_rgba(25,28,26,0.28)] sm:px-4 sm:text-sm lg:shadow-none",
                          highlightRow &&
                            "border-l-[3px] border-l-gold bg-[#F6EFE0] dark:bg-[#1A241E]",
                        )}
                      >
                        {row.label}
                      </th>
                      {SAMPLE_OFFERS_CONTENT.offers.map((offer) => {
                        const isSelected = selectedOfferId === offer.id;
                        return (
                          <td
                            key={offer.id}
                            className={cn(
                              "border-r border-rule px-4 py-4 align-top text-sm leading-relaxed text-ink-muted last:border-r-0",
                              isSelected &&
                                "bg-forest/[0.04] text-ink ring-1 ring-inset ring-forest/25 dark:bg-gold/[0.06] dark:ring-gold/30",
                            )}
                          >
                            {row.values[offer.id]}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
