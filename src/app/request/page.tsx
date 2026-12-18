import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUYER_FORM_COPY } from "@/content/forms";
import { BuyerRequestForm } from "@/components/forms/BuyerRequestForm";
import { isDemoMode } from "@/lib/demo-mode";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Get comparable solar quotes in Lahore",
  description:
    "Submit one structured rooftop solar request for free in Lahore and compare up to three standardized offers from verified installers.",
  alternates: {
    canonical: "/request",
  },
  openGraph: {
    title: "Get comparable solar quotes in Lahore | SolarBoli",
    description:
      "Submit one structured rooftop solar request for free in Lahore and compare up to three standardized offers.",
    url: "/request",
  },
  twitter: {
    card: "summary_large_image",
    title: "Get comparable solar quotes in Lahore | SolarBoli",
    description:
      "Submit one structured rooftop solar request for free in Lahore.",
  },
};

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ kw?: string }>;
}) {
  const demoMode = isDemoMode();
  const params = await searchParams;
  const rawKw = typeof params.kw === "string" ? params.kw.trim() : "";
  const validKw = /^\d+(\.\d+)?$/.test(rawKw) ? rawKw : undefined;

  return (
    <section className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href="/"
          className="link-underline inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Back to overview</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 border-t border-rule-strong pt-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial intro */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-solar-ink">
              {BUYER_FORM_COPY.eyebrow}
            </p>
            <h1 className="font-editorial mt-3 text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.98] text-forest dark:text-ink">
              {BUYER_FORM_COPY.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {BUYER_FORM_COPY.subtitle}
            </p>

            <div className="mt-8 border-t border-rule-strong pt-5 text-xs leading-relaxed text-ink-muted">
              <p className="font-mono uppercase tracking-[0.14em] text-ink">
                What SolarBoli does not do
              </p>
              <p className="mt-2">
                We do not install solar systems, provide engineering designs,
                guarantee prices, offer financing, or hold customer payments.
                Deals stay strictly between you and the installer you pick.
              </p>
            </div>
          </div>

          {/* Right 5-step form */}
          <div className="lg:col-span-7">
            <BuyerRequestForm initialSuggestedKw={validKw} demoMode={demoMode} />
          </div>
        </div>
      </div>
    </section>
  );
}
