import { ROADMAP_FAQ_CONTENT } from "@/content/roadmap-faq";
import { SectionHeader } from "@/components/sections/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function RoadmapFaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ROADMAP_FAQ_CONTENT.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-faq-heading"
      className="bg-paper py-20 sm:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          number={ROADMAP_FAQ_CONTENT.number}
          title={ROADMAP_FAQ_CONTENT.title}
          intro={ROADMAP_FAQ_CONTENT.intro}
          headingId="roadmap-faq-heading"
        />

        {/* Part 1: Horizontal 3-phase planned roadmap */}
        <div className="mt-14">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            {ROADMAP_FAQ_CONTENT.roadmapHeading}
          </h3>

          <div className="relative mt-6 grid grid-cols-1 gap-8 border-t border-rule-strong pt-8 md:grid-cols-3 md:gap-8">
            {ROADMAP_FAQ_CONTENT.phases.map((item, idx) => (
              <div
                key={item.phase}
                className="relative border-l border-rule-strong pl-5 md:border-l-0 md:pl-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-forest dark:text-ink">
                    {item.phase}
                  </span>
                  <span className="border border-rule-strong bg-paper-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {item.status}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-2"
                >
                  <span
                    className={
                      idx === 0
                        ? "size-2.5 rounded-full bg-gold"
                        : "size-2.5 rounded-full border border-rule-strong bg-paper"
                    }
                  />
                  <span className="h-px flex-1 bg-rule" />
                </div>
                <h4 className="font-editorial mt-4 text-2xl text-forest dark:text-ink sm:text-[1.75rem]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: FAQ Accordion */}
        <div id="faq" className="mt-20 border-t border-rule-strong pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-editorial text-3xl leading-[1.05] text-forest dark:text-ink sm:text-4xl">
                {ROADMAP_FAQ_CONTENT.faqHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Direct answers about pricing, privacy, verification, and our
                current pilot stage.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                className="border-t border-rule-strong"
              >
                {ROADMAP_FAQ_CONTENT.faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
