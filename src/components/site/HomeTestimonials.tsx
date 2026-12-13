import { Quote } from "lucide-react";

import { homeTestimonials } from "@/lib/site-data";
import { SectionHeading } from "./shared";

export function HomeTestimonials() {
  return (
    <section className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Client Stories"
          sub="How local businesses turn consistent reels into walk-in customers and daily WhatsApp enquiries."
        >
          Trusted by <span className="serif-accent">Growing Local Brands</span>
        </SectionHeading>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {homeTestimonials.map((item) => (
            <li
              key={item.author}
              className="reveal flex flex-col justify-between rounded-[2rem] border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="icon-tile size-11">
                    <Quote className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-sun-soft px-3.5 py-1 text-xs font-bold text-ink">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-6 text-base leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <p className="text-sm font-extrabold tracking-tight text-foreground">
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
