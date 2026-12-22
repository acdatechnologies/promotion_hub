import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

import { whyPromotionHub } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.06,
    cardFrom: {
      y: 24,
      scale: 0.97,
    },
  });

  return (
    <section ref={sectionRef} id="why" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Why Promotion Hub?">
          <SplitWords text="More Than Just" />{" "}
          <span className="serif-accent">
            <SplitWords text="Social Media Management." />
          </span>
        </SectionHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyPromotionHub.map((point, i) => (
            <li
              key={point}
              data-stagger-card=""
              className="reveal card-sheen group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-sun-soft/40 hover:shadow-lift active:-translate-y-1 active:scale-[0.985] active:border-gold"
            >
              <span className="why-float inline-flex shrink-0 rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-active:scale-110" style={{ "--delay": `${i * 150}ms` } as React.CSSProperties}>
                <span className="icon-tile size-11 rounded-full transition-shadow duration-300 group-hover:ring-4 group-hover:ring-primary/35">
                  <CheckCircle2 className="size-5" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-bold tracking-[0.2em] text-amber uppercase">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-0.5 text-base font-bold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-0.5">{point}</p>
              </div>
              <span
                className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
