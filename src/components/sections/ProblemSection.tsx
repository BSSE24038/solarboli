"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { PROBLEM_CONTENT } from "@/content/problem";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function ProblemSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="the-problem"
      aria-labelledby="problem-heading"
      className="border-b border-rule-strong bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={PROBLEM_CONTENT.number}
          title={PROBLEM_CONTENT.title}
          intro={PROBLEM_CONTENT.intro}
          headingId="problem-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left 5 cols: three short points separated by thin rules */}
          <div className="lg:col-span-5">
            <ul className="divide-y divide-rule-strong border-y border-rule-strong">
              {PROBLEM_CONTENT.points.map((point) => (
                <li key={point.id} className="py-6 first:pt-5 last:pb-5">
                  <h3 className="text-base font-semibold tracking-tight text-forest dark:text-ink">
                    {point.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right 7 cols: messy pile of 4 illustrative shop quotes */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-rule bg-paper-muted/45 px-4 py-8 sm:px-8 sm:py-10">
              <div className="mb-5 flex items-center justify-between border-b border-rule pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {PROBLEM_CONTENT.pileCaption}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  4 unstandardized quotes
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {PROBLEM_CONTENT.cards.map((card, index) => {
                  const targetTransform = {
                    opacity: 1,
                    rotate: card.rotationDeg,
                    x: card.offsetX * 0.45,
                    y: card.offsetY * 0.45,
                  };

                  return (
                    <motion.article
                      key={card.id}
                      initial={
                        prefersReducedMotion
                          ? targetTransform
                          : {
                              opacity: 1,
                              rotate: 0,
                              x: 0,
                              y: 18 + index * 4,
                            }
                      }
                      whileInView={targetTransform}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.65,
                        delay: prefersReducedMotion ? 0 : index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "relative border border-rule-strong bg-[#FFFFFF] p-4 text-[#191C1A] dark:bg-paper-elevated dark:text-ink",
                        index % 2 === 1 && "sm:mt-3",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-rule pb-2">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
                          {card.shopName}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">
                          {card.channelLabel}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-solar-ink">
                            {card.sizeText}
                          </span>
                          <span className="tabular-nums-mono text-sm font-semibold text-forest dark:text-ink">
                            {card.priceText}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          {card.equipmentText}
                        </p>
                        <p className="border-t border-rule pt-2 text-xs text-ink">
                          {card.termsText}
                        </p>
                        <p
                          className={cn(
                            "font-mono text-[11px]",
                            card.warrantyMissing
                              ? "text-terracotta"
                              : "text-ink-muted",
                          )}
                        >
                          {card.warrantyText}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
