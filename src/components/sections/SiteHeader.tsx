"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { HEADER_CTA, NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { SolarBoliMark } from "@/components/illustrations/SolarBoliMark";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-rule bg-paper/92 backdrop-blur-sm transition-[padding,background-color] duration-200",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark + custom SVG sun mark */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2.5 text-forest dark:text-ink"
            onClick={() => setMenuOpen(false)}
          >
            <SolarBoliMark
              size={scrolled ? 24 : 28}
              className="transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-editorial text-2xl leading-none tracking-tight sm:text-[1.65rem]">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <span className="hidden border-l border-rule-strong pl-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted xl:inline-block">
            Lahore Pilot
          </span>
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline inline-flex min-h-11 items-center text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Primary CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href={HEADER_CTA.href}>
              <span>{HEADER_CTA.label}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-rule-strong text-ink transition-colors hover:bg-paper-muted md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-rule bg-paper px-5 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-rule">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between py-2 text-base font-medium text-ink"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="size-4 text-ink-muted" aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <Button asChild className="w-full justify-between">
              <Link href={HEADER_CTA.href} onClick={() => setMenuOpen(false)}>
                <span>{HEADER_CTA.label}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-between">
              <Link href="/installers" onClick={() => setMenuOpen(false)}>
                <span>Join as an installer</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
