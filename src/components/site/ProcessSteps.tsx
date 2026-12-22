import { useRef } from "react";

import { processSteps } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function ProcessSteps() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.1,
    cardFrom: {
      y: 36,
      scale: 0.95,
    },
  });

  return (
    <section ref={sectionRef} className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Process"
          sub="A clear, structured workflow built to turn everyday business moments into consistent organic growth."
        >
          <SplitWords text="Understand. Plan. Create." />{" "}
          <span className="serif-accent">
            <SplitWords text="Publish. Grow." />
          </span>
        </SectionHeading>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((item) => (
            <li
              key={item.step}
              data-stagger-card=""
              className="reveal card-sheen group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:-translate-y-1 active:scale-[0.985] active:border-gold"
            >
              <span className="why-float serif-accent inline-block text-4xl leading-none text-amber transition-transform duration-300 group-hover:scale-110 group-active:scale-110">
                {item.step}
              </span>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wide text-foreground/70 uppercase">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <span
                className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
