import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  intro?: string;
  headingId?: string;
  dark?: boolean;
  className?: string;
}

/** Shared editorial section header with oversized Instrument Serif numeral and 1px hairline rule. */
export function SectionHeader({
  number,
  title,
  intro,
  headingId,
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "border-t pt-6 sm:pt-8",
        dark ? "border-white/20" : "border-rule-strong",
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="flex items-baseline gap-4 lg:col-span-7">
          <span
            aria-hidden="true"
            className={cn(
              "font-editorial text-[clamp(2.5rem,5vw,4.25rem)] leading-none select-none",
              dark ? "text-[#C4CEC7]/75" : "text-ink-muted/65",
            )}
          >
            {number}
          </span>
          <h2
            id={headingId}
            className={cn(
              "font-editorial text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.98]",
              dark ? "text-[#F6F3EC]" : "text-forest dark:text-ink",
            )}
          >
            <span className="sr-only">Section {number}: </span>
            {title}
          </h2>
        </div>

        {intro && (
          <p
            className={cn(
              "max-w-[50ch] text-sm leading-relaxed sm:text-base lg:col-span-5",
              dark ? "text-[#D5DED8]" : "text-ink-muted",
            )}
          >
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
