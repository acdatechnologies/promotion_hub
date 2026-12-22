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
              className="reveal group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-sun-soft/40 hover:shadow-lift"
            >
              <span className="icon-tile size-11 shrink-0 rounded-full">
                <CheckCircle2 className="size-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-bold tracking-[0.2em] text-amber uppercase">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-0.5 text-base font-bold tracking-tight text-foreground">{point}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
