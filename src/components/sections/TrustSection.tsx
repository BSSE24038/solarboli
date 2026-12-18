import { Check, X } from "lucide-react";
import { TRUST_CONTENT } from "@/content/trust";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function TrustSection() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="bg-forest text-[#F6F3EC] dark:bg-forest-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={TRUST_CONTENT.number}
          title={TRUST_CONTENT.title}
          intro={TRUST_CONTENT.intro}
          headingId="trust-heading"
          dark
        />

        <p className="mt-8 inline-block border border-white/25 bg-[#0F1F1B] px-3.5 py-2 font-mono text-xs text-[#E4E9E5]">
          {TRUST_CONTENT.honestPilotNote}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: numbered verification ledger */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4CEC7]">
              {TRUST_CONTENT.checksHeading}
            </h3>
            <ol className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {TRUST_CONTENT.checks.map((item) => (
                <li
                  key={item.number}
                  className="grid grid-cols-12 gap-4 py-5"
                >
                  <span className="font-editorial col-span-2 text-3xl leading-none text-[#C4CEC7] sm:col-span-1">
                    {item.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h4 className="text-base font-medium text-[#F6F3EC]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#D5DED8]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Platform rules */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4CEC7]">
              {TRUST_CONTENT.rulesHeading}
            </h3>
            <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {TRUST_CONTENT.rules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 py-4 text-sm leading-relaxed text-[#E4E9E5]"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[#72BAA5]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Terracotta-bordered "What we don't do" block */}
        <div className="mt-12 border border-terracotta bg-[#0F1F1B] p-6 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2B8B2]">
            {TRUST_CONTENT.dontDoHeading}
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST_CONTENT.dontDoItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#E4E9E5]"
              >
                <X
                  className="mt-0.5 size-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
