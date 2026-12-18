import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NET_BILLING_GUIDE_CONTENT } from "@/content/net-billing-guide";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Net billing in Lahore (Feb 2026 guide)",
  description:
    "Plain-language guide to Pakistan's February 2026 shift from net metering to net billing, PKR 11 export vs PKR 50+ grid rates, and 8 questions to ask installers.",
  alternates: {
    canonical: "/net-billing",
  },
  openGraph: {
    title: "Net billing in Lahore (Feb 2026 guide) | SolarBoli",
    description:
      "Plain-language summary of NEPRA Prosumer Regulations 2026, export vs grid tariff differences, and questions to ask Lahore solar installers.",
    url: "/net-billing",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Net billing in Lahore (Feb 2026 guide) | SolarBoli",
    description:
      "Plain-language summary of NEPRA Prosumer Regulations 2026 and what to ask solar installers in Lahore.",
  },
};

export default function NetBillingGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: NET_BILLING_GUIDE_CONTENT.title,
    description: NET_BILLING_GUIDE_CONTENT.subtitle,
    author: {
      "@type": "Organization",
      name: "SolarBoli",
    },
    publisher: {
      "@type": "Organization",
      name: "SolarBoli",
    },
  };

  return (
    <article className="bg-paper py-12 sm:py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="link-underline inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <header className="mt-6 border-t border-rule-strong pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-solar-ink">
              {NET_BILLING_GUIDE_CONTENT.eyebrow}
            </p>
            <p className="font-mono text-[11px] text-ink-muted">
              {NET_BILLING_GUIDE_CONTENT.lastReviewed}
            </p>
          </div>

          <h1 className="font-editorial mt-4 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] text-forest dark:text-ink">
            {NET_BILLING_GUIDE_CONTENT.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {NET_BILLING_GUIDE_CONTENT.subtitle}
          </p>

          {/* Key rate contrast summary in mono */}
          <div className="mt-7 grid grid-cols-1 gap-px border border-rule-strong bg-rule-strong sm:grid-cols-3">
            <div className="bg-paper-elevated p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Export buyback
              </p>
              <p className="tabular-nums-mono mt-1 text-xl font-semibold text-solar-ink">
                ~PKR 11 / unit
              </p>
            </div>
            <div className="bg-paper-elevated p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Grid price (many homes)
              </p>
              <p className="tabular-nums-mono mt-1 text-xl font-semibold text-terracotta">
                PKR 50+ / unit
              </p>
            </div>
            <div className="bg-paper-elevated p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Reported contract
              </p>
              <p className="tabular-nums-mono mt-1 text-xl font-semibold text-forest dark:text-ink">
                5 years
              </p>
            </div>
          </div>

          {/* Mandatory source notice box */}
          <div className="mt-6 border border-terracotta/80 bg-paper-elevated px-4 py-3.5 text-xs leading-relaxed text-ink">
            {NET_BILLING_GUIDE_CONTENT.sourceNotice}
          </div>
        </header>

        {/* Section 1: What changed */}
        <section className="mt-12 border-t border-rule-strong pt-8">
          <h2 className="font-editorial text-3xl text-forest dark:text-ink sm:text-4xl">
            What changed
          </h2>
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {NET_BILLING_GUIDE_CONTENT.whatChanged.map((item) => (
              <li
                key={item}
                className="py-4 text-sm leading-relaxed text-ink sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Section 2: Why it matters for your roof */}
        <section className="mt-12 border-t border-rule-strong pt-8">
          <h2 className="font-editorial text-3xl text-forest dark:text-ink sm:text-4xl">
            Why it matters for your roof
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink sm:text-base">
            {NET_BILLING_GUIDE_CONTENT.whyItMatters.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Section 3: 8 questions to ask an installer */}
        <section className="mt-12 border-t border-rule-strong pt-8">
          <h2 className="font-editorial text-3xl text-forest dark:text-ink sm:text-4xl">
            Questions to ask an installer
          </h2>
          <ol className="mt-5 divide-y divide-rule-strong border-y border-rule-strong">
            {NET_BILLING_GUIDE_CONTENT.questionsToAsk.map((item) => (
              <li key={item.number} className="grid grid-cols-12 gap-3 py-5">
                <span className="font-editorial col-span-2 text-2xl leading-none text-ink-muted sm:col-span-1">
                  {item.number}
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="text-sm font-semibold text-forest dark:text-ink sm:text-base">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Small CTA to /request */}
        <div className="mt-12 border border-rule-strong bg-paper-elevated p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Pilot opening in Lahore
          </p>
          <h2 className="font-editorial mt-2 text-3xl text-forest dark:text-ink">
            Compare up to three installer offers side by side.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Submit one structured request and receive offers that answer these
            exact equipment, paperwork, and warranty questions.
          </p>
          <div className="mt-5">
            <Button asChild size="lg">
              <Link href="/request">
                <span>Get comparable quotes</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
