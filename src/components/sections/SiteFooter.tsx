import Link from "next/link";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";
import { SolarBoliMark } from "@/components/illustrations/SolarBoliMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule-strong bg-forest text-[#F6F3EC] dark:bg-forest-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand & honest pilot disclosure */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2.5 text-[#F6F3EC]"
            >
              <SolarBoliMark size={28} />
              <span className="font-editorial text-3xl leading-none tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D8DFDA]">
              A reverse marketplace for comparable rooftop solar quotes in{" "}
              {SITE_CONFIG.city}. Homeowners post once for free; up to three
              verified installers reply in one standard format.
            </p>
            <p className="mt-5 max-w-md border-l-2 border-gold/80 pl-3.5 text-xs leading-relaxed text-[#C4CEC7]">
              {SITE_CONFIG.honestDisclosure}
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4CEC7]">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((item) => {
                    const isExternal = item.href.startsWith("mailto:");
                    return (
                      <li key={item.href}>
                        {isExternal ? (
                          <a
                            href={item.href}
                            className="link-underline inline-flex min-h-11 items-center text-sm text-[#E4E9E5] transition-colors hover:text-[#F6F3EC]"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="link-underline inline-flex min-h-11 items-center text-sm text-[#E4E9E5] transition-colors hover:text-[#F6F3EC]"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom hairline bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-[#C4CEC7] sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.originCredit}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A9B7AF]">
            {SITE_CONFIG.pilotNotice} · {SITE_CONFIG.contactEmail}
          </p>
        </div>
      </div>
    </footer>
  );
}
