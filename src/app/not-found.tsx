import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SolarBoliMark } from "@/components/illustrations/SolarBoliMark";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="border-t border-rule-strong pt-8">
          <div className="flex items-center gap-3 text-forest dark:text-ink">
            <SolarBoliMark size={30} />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              404 · Page not found
            </span>
          </div>

          <h1 className="font-editorial mt-6 text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.98] text-forest dark:text-ink">
            This roof isn&apos;t on our map.
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted">
            The page you requested could not be found. Return to the main
            overview or start a quote request directly.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to home</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/request">
                <span>Get comparable quotes</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
