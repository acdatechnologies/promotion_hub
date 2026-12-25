import { useRef } from "react";
import { Quote } from "lucide-react";

import { homeTestimonials } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function HomeTestimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.1,
    cardFrom: {
      y: 32,
      scale: 0.97,
    },
  });

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          sub="How local businesses turn consistent reels into walk-in customers and daily WhatsApp enquiries."
        >
          <SplitWords text="Trusted by" />{" "}
          <span className="serif-accent">
            <SplitWords text="Growing Local Brands" />
          </span>
        </SectionHeading>

        <ul className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3 md:gap-6">
          {homeTestimonials.map((item) => (
            <li
              key={item.author}
              data-stagger-card=""
              className="card-sheen group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="icon-tile size-10">
                    <Quote className="size-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-sun-soft px-3 py-1 text-xs font-semibold text-ink">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-bold tracking-tight text-foreground">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">{item.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
