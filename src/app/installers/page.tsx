import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { INSTALLER_FORM_COPY } from "@/content/forms";
import { InstallerApplicationForm } from "@/components/forms/InstallerApplicationForm";
import { isDemoMode } from "@/lib/demo-mode";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Join as a verified Lahore solar installer",
  description:
    "Apply to SolarBoli's Lahore pilot. Pay only to unlock WhatsApp-verified homeowner requests with zero project commission.",
  alternates: {
    canonical: "/installers",
  },
  openGraph: {
    title: "Join as a verified Lahore solar installer | SolarBoli",
    description:
      "Apply to SolarBoli's Lahore pilot. Pay only to unlock WhatsApp-verified homeowner requests.",
    url: "/installers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Join as a verified Lahore solar installer | SolarBoli",
    description:
      "Apply to SolarBoli's Lahore pilot with free pilot credits and zero commission.",
  },
};

export default function InstallersPage() {
  const demoMode = isDemoMode();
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
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-solar-ink">
              {INSTALLER_FORM_COPY.eyebrow}
            </p>
            <h1 className="font-editorial mt-3 text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.98] text-forest dark:text-ink">
              {INSTALLER_FORM_COPY.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {INSTALLER_FORM_COPY.subtitle}
            </p>

            <div className="mt-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                {INSTALLER_FORM_COPY.whatHappensNextHeading}
              </h2>
              <ol className="mt-4 divide-y divide-rule-strong border-y border-rule-strong">
                {INSTALLER_FORM_COPY.steps.map((item) => (
                  <li key={item.number} className="grid grid-cols-12 gap-3 py-4">
                    <span className="font-editorial col-span-2 text-2xl leading-none text-ink-muted">
                      {item.number}
                    </span>
                    <div className="col-span-10">
                      <h3 className="text-sm font-semibold text-forest dark:text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right application form */}
          <div className="lg:col-span-7">
            <InstallerApplicationForm demoMode={demoMode} />
          </div>
        </div>
      </div>
    </section>
  );
}
