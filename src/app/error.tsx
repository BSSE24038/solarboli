"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { SolarBoliMark } from "@/components/illustrations/SolarBoliMark";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[app/error]", error);
  }, [error]);

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="border-t border-rule-strong pt-8">
          <div className="flex items-center gap-3 text-forest dark:text-ink">
            <SolarBoliMark size={30} />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              Unexpected error
            </span>
          </div>

          <h1 className="font-editorial mt-6 text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.98] text-forest dark:text-ink">
            Something went wrong on this page.
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted">
            You can retry loading this section or return to the SolarBoli home
            page.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button type="button" size="lg" onClick={reset}>
              <RotateCcw className="size-4" aria-hidden="true" />
              <span>Try again</span>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to home</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
