import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HERO_COPY } from "@/data/hero";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { LahoreRooftops } from "@/components/illustrations/LahoreRooftops";

const HERO_INTRO_GUARD_SCRIPT = `try{if(sessionStorage.getItem("solarboli_hero_intro")==="1"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-hero-intro","skip")}}catch(e){}`;

export function HeroSection() {
  return (
    <section
      id="hero-section"
      aria-labelledby="hero-headline"
      className="hero-sky-bg relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-x-clip border-b border-rule-strong"
    >
      {/* Prevent intro replay flicker on repeat visits within the same session */}
      <script dangerouslySetInnerHTML={{ __html: HERO_INTRO_GUARD_SCRIPT }} />

      {/* Editorial headline + subcopy + CTAs */}
      <div className="mx-auto w-full max-w-7xl px-5 pt-5 sm:px-8 sm:pt-7 lg:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-11 xl:col-span-10">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              <span
                className="hero-gold-dot inline-block size-2 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>{HERO_COPY.eyebrow}</span>
            </p>

            <h1
              id="hero-headline"
              className="font-editorial mt-3 text-[clamp(2.65rem,13vw,3.9rem)] leading-[0.95] tracking-[-0.03em] text-forest dark:text-ink sm:mt-4 sm:text-[clamp(3.1rem,7.2vw,7rem)]"
            >
              <span className="hero-line-1 block">{HERO_COPY.headlineLine1}</span>
              <span className="hero-line-2 mt-1 block">
                <span className="relative inline-block italic">
                  {HERO_COPY.headlineItalicWord}
                  <svg
                    viewBox="0 0 260 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 h-[0.14em] w-full overflow-visible"
                  >
                    <path
                      d="M 2 13 Q 68 3 136 10 T 258 6"
                      fill="none"
                      stroke="var(--gold)"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      pathLength={1}
                      className="hero-underline-path"
                    />
                  </svg>
                </span>
                {HERO_COPY.headlineLine2Rest}
              </span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:mt-6 sm:text-lg">
              {HERO_COPY.subcopy}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 sm:mt-7">
              <MagneticButton>
                <Button asChild size="lg">
                  <Link href={HERO_COPY.primaryCta.href}>
                    <span>{HERO_COPY.primaryCta.label}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </MagneticButton>

              <Link
                href={HERO_COPY.secondaryCta.href}
                className="link-underline inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-forest dark:hover:text-ink"
              >
                <span>{HERO_COPY.secondaryCta.label}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lahore rooftop skyline + scroll-linked sun + bottom policy strip */}
      <div className="mt-4 w-full sm:mt-6">
        <LahoreRooftops targetId="hero-section" />

        <div
          aria-label={HERO_COPY.factsStripLabel}
          className="border-t border-rule-strong bg-paper/95 backdrop-blur-[2px]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {HERO_COPY.factsStripLabel}
            </span>

            <dl className="grid grid-cols-2 divide-x divide-rule-strong sm:flex sm:items-center">
              {HERO_COPY.factsStrip.map((item, idx) => (
                <div
                  key={item.label}
                  className={cn(
                    "font-mono text-[11px] tracking-tight text-ink sm:px-4 sm:text-xs sm:first:pl-0 sm:last:pr-0",
                    idx === 0 ? "pr-3" : "pl-3",
                    item.hideOnMobile && "hidden sm:block",
                  )}
                >
                  <dt className="sr-only">Fact</dt>
                  <dd>{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
