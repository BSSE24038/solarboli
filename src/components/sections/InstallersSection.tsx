import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INSTALLERS_CONTENT } from "@/content/installers";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/button";

export function InstallersSection() {
  return (
    <section
      id="for-installers"
      aria-labelledby="installers-heading"
      className="border-b border-rule-strong bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={INSTALLERS_CONTENT.number}
          title={INSTALLERS_CONTENT.title}
          intro={INSTALLERS_CONTENT.intro}
          headingId="installers-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left: How credits work */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              {INSTALLERS_CONTENT.howCreditsWorkHeading}
            </h3>
            <ul className="mt-4 divide-y divide-rule-strong border-y border-rule-strong">
              {INSTALLERS_CONTENT.creditBullets.map((item) => (
                <li key={item.label} className="py-4">
                  <p className="text-sm font-semibold text-forest dark:text-ink sm:text-base">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button asChild size="lg">
                <Link href={INSTALLERS_CONTENT.ctaHref}>
                  <span>{INSTALLERS_CONTENT.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Clean unit-economics graphic */}
          <div className="lg:col-span-6">
            <div className="border border-rule-strong bg-paper-elevated p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule-strong pb-4">
                <h3 className="font-editorial text-2xl text-forest dark:text-ink sm:text-3xl">
                  {INSTALLERS_CONTENT.economicsHeading}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  PKR 900k benchmark
                </span>
              </div>

              <p className="mt-3 font-mono text-xs text-terracotta">
                {INSTALLERS_CONTENT.economicsSublabel}
              </p>

              <dl className="mt-6 divide-y divide-rule border-y border-rule">
                {INSTALLERS_CONTENT.economicsRows.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-12 items-baseline gap-3 py-4"
                  >
                    <dt className="col-span-7 text-sm font-medium text-ink">
                      {row.metric}
                      <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                        {row.note}
                      </span>
                    </dt>
                    <dd className="tabular-nums-mono col-span-5 text-right text-xl font-semibold text-forest dark:text-ink sm:text-2xl">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Proportional bar visual: ~2% unlock cost vs 98% project value */}
              <div className="mt-6">
                <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                  <span>~2% unlock cost (~PKR 18,700)</span>
                  <span>PKR 900,000 typical project</span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 flex h-4 w-full border border-rule-strong bg-paper-muted"
                >
                  <div className="h-full w-[3%] min-w-2 bg-gold" />
                  <div className="h-full flex-1 bg-solar/25" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
