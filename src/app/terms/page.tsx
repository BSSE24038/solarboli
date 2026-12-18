import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TERMS_CONTENT } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of use (draft)",
  description:
    "Draft terms of use for the SolarBoli Lahore pilot—covering our non-custodial role, independent installers, and pilot stage limitations.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of use (draft) | SolarBoli",
    description:
      "Draft terms of use for the SolarBoli Lahore solar quotes pilot.",
    url: "/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of use (draft) | SolarBoli",
    description:
      "Draft terms of use for the SolarBoli Lahore solar quotes pilot.",
  },
};

export default function TermsPage() {
  return (
    <article className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="link-underline inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <div className="mt-6 border border-terracotta bg-terracotta/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-terracotta-ink">
          {TERMS_CONTENT.draftBanner}
        </div>

        <header className="mt-6 border-t border-rule-strong pt-8">
          <h1 className="font-editorial text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.98] text-forest dark:text-ink">
            {TERMS_CONTENT.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {TERMS_CONTENT.subtitle}
          </p>
        </header>

        <div className="mt-10 space-y-10 border-t border-rule-strong pt-8">
          {TERMS_CONTENT.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-2xl text-forest dark:text-ink sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
