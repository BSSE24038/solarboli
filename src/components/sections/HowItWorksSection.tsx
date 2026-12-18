"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { HOW_IT_WORKS_CONTENT } from "@/content/how-it-works";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { HowItWorksVisual } from "@/components/illustrations/HowItWorksVisuals";

export function HowItWorksSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = HOW_IT_WORKS_CONTENT.steps.length;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(latest * count * 0.999)));
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const jumpToStep = (index: number) => {
    setActiveIndex(index);
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = wrapperRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = (index + 0.15) / HOW_IT_WORKS_CONTENT.steps.length;
    window.scrollTo({
      top: top + scrollable * targetProgress,
      behavior: "auto",
    });
  };

  const activeStep = HOW_IT_WORKS_CONTENT.steps[activeIndex];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-forest text-[#F6F3EC] dark:bg-forest-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={HOW_IT_WORKS_CONTENT.number}
          title={HOW_IT_WORKS_CONTENT.title}
          intro={HOW_IT_WORKS_CONTENT.intro}
          headingId="how-it-works-heading"
          dark
        />

        {/* Desktop sticky scroll-driven sequence */}
        <div
          ref={wrapperRef}
          className="relative mt-14 hidden lg:block lg:h-[400vh]"
        >
          <div className="sticky top-24 flex min-h-[calc(100svh-8rem)] items-center py-6">
            <div className="grid w-full grid-cols-12 items-center gap-8">
              {/* Thin vertical progress line with 6 dots on the far left */}
              <div className="col-span-1 flex justify-center">
                <div
                  className="relative flex flex-col items-center justify-between py-2"
                  style={{ height: "280px" }}
                  role="tablist"
                  aria-label="Process steps"
                >
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 top-4 w-px bg-white/20"
                  />
                  {HOW_IT_WORKS_CONTENT.steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    const isPassed = idx < activeIndex;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Step ${step.number}: ${step.title}`}
                        onClick={() => jumpToStep(idx)}
                        className="group relative z-10 flex min-h-11 min-w-11 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <span
                          className={cn(
                            "block rounded-full transition-transform duration-200",
                            isActive
                              ? "size-3 bg-gold ring-4 ring-gold/25"
                              : isPassed
                                ? "size-2 bg-[#72BAA5]"
                                : "size-2 border border-white/45 bg-forest-deep group-hover:border-white",
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sticky active step number, title, and description */}
              <div className="col-span-5 pr-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.number}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.25, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -12 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4CEC7]">
                      Step {activeStep.number} of 06
                    </p>
                    <div
                      aria-hidden="true"
                      className="font-editorial mt-3 text-[clamp(4rem,6.5vw,5.75rem)] leading-none text-[#F6F3EC]"
                    >
                      {activeStep.number}
                    </div>
                    <h3 className="font-editorial mt-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.04] text-[#F6F3EC]">
                      {activeStep.title}
                    </h3>
                    <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[#D5DED8]">
                      {activeStep.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right visual panel + persistent non-custodial caption */}
              <div className="col-span-6">
                <div className="border border-white/18 bg-[#0F1F1B] p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.visualId}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0.25, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -12 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.16,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <HowItWorksVisual visualId={activeStep.visualId} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-4 border-l-2 border-gold/80 pl-3.5 text-sm leading-relaxed text-[#D5DED8]">
                  {HOW_IT_WORKS_CONTENT.persistentCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet vertical stack (no sticky) */}
        <div className="mt-10 space-y-10 lg:hidden">
          {HOW_IT_WORKS_CONTENT.steps.map((step) => (
            <motion.article
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-white/15 pt-8 first:border-t-0 first:pt-0"
            >
              <div className="border border-white/18 bg-[#0F1F1B] p-4">
                <HowItWorksVisual visualId={step.visualId} />
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-editorial text-4xl leading-none text-[#C4CEC7]">
                  {step.number}
                </span>
                <h3 className="font-editorial text-3xl leading-[1.05] text-[#F6F3EC]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D5DED8]">
                {step.description}
              </p>
            </motion.article>
          ))}

          <p className="border-t border-white/20 border-l-2 border-l-gold/80 pl-3.5 pt-5 text-sm leading-relaxed text-[#D5DED8]">
            {HOW_IT_WORKS_CONTENT.persistentCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
