import { useRef } from "react";
import {
  Check,
  Clapperboard,
  Megaphone,
  Palette,
  Share2,
  TrendingUp,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { servicesList } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

const serviceIcons: LucideIcon[] = [
  Clapperboard,
  Share2,
  Palette,
  Megaphone,
  Users,
  TrendingUp,
  UserCheck,
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 38,
      scale: 0.96,
    },
  });

  return (
    <section ref={sectionRef} id="services" className="relative scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our Services">
          <SplitWords text="What We" />{" "}
          <span className="serif-accent">
            <SplitWords text="Do" />
          </span>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map(({ title, items }, i) => {
            const Icon = serviceIcons[i] ?? Clapperboard;
            return (
              <li
                key={title}
                data-stagger-card=""
                className={`reveal group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:-translate-y-1 active:scale-[0.985] active:border-gold active:shadow-lift ${
                  i === servicesList.length - 1
                    ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)] lg:col-span-1 lg:col-start-2 lg:max-w-none"
                    : ""
                }`}
              >
                <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
                <div>
                  <div className="relative flex items-start justify-between">
                    <span
                      className="why-float inline-flex rounded-full transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 group-active:scale-110 group-active:-rotate-6"
                      style={{ "--delay": `${i * 180}ms` } as React.CSSProperties}
                    >
                      <span className="icon-tile size-14 transition-shadow duration-300 group-hover:ring-4 group-hover:ring-primary/35 group-active:ring-4 group-active:ring-primary/35">
                        <Icon className="size-6 transition-transform duration-300 group-hover:scale-110 group-active:scale-110" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="serif-accent text-3xl leading-none text-ink/55 transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-ink group-active:scale-110 group-active:text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-6 text-xl font-bold tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                    {title}
                  </h3>
                  <ul className="relative mt-4 space-y-2 text-sm text-muted-foreground">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 transition-transform duration-300 group-hover:translate-x-0.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-amber transition-transform duration-300 group-hover:scale-110" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span
                  className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
                  aria-hidden="true"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
