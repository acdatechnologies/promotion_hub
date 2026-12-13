import { useRef } from "react";

import { packageFaqs } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function PackageFaqs() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.09,
    cardFrom: {
      y: 30,
      scale: 0.97,
    },
  });

  return (
    <section ref={sectionRef} className="px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Common Questions"
          sub="Clear answers before you pick your monthly growth package."
        >
          <SplitWords text="Frequently Asked" />{" "}
          <span className="serif-accent">
            <SplitWords text="Questions" />
          </span>
        </SectionHeading>

        <dl className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
          {packageFaqs.map((faq) => (
            <div
              key={faq.q}
              data-stagger-card=""
              className="reveal card-sheen group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-lift sm:p-7"
            >
              <dt className="text-base font-bold tracking-tight text-foreground sm:text-lg">{faq.q}</dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
