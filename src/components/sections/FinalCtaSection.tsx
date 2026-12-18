import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA_CONTENT } from "@/content/final-cta";
import { SolarBoliMark } from "@/components/illustrations/SolarBoliMark";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="border-t border-rule-strong bg-forest-deep text-[#F6F3EC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-white/15 pb-6">
          <span className="font-editorial text-3xl leading-none text-[#C4CEC7]">
            {FINAL_CTA_CONTENT.number}
          </span>
          <SolarBoliMark size={32} className="text-[#F6F3EC]" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="final-cta-heading"
              className="font-editorial text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] tracking-[-0.025em] text-[#F6F3EC]"
            >
              {FINAL_CTA_CONTENT.headline}
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-[#D5DED8]">
              {FINAL_CTA_CONTENT.subnote}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Button asChild variant="accent" size="lg">
              <Link href={FINAL_CTA_CONTENT.primaryCta.href}>
                <span>{FINAL_CTA_CONTENT.primaryCta.label}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 text-[#F6F3EC] hover:border-white hover:bg-white/10"
            >
              <Link href={FINAL_CTA_CONTENT.secondaryCta.href}>
                <span>{FINAL_CTA_CONTENT.secondaryCta.label}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
