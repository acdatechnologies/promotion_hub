import { useRef } from "react";
import { Lightbulb, Repeat, TrendingUp, Video, type LucideIcon } from "lucide-react";

import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

const highlights: { title: string; icon: LucideIcon }[] = [
  { title: "Creative Content Strategy", icon: Lightbulb },
  { title: "Consistent Brand Presence", icon: Repeat },
  { title: "Professional Video Production", icon: Video },
  { title: "Performance Tracking", icon: TrendingUp },
];

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.1,
    cardFrom: {
      clipPath: "inset(24% 0% 0% 0%)",
      y: 34,
      scale: 0.96,
    },
  });

  return (
    <section ref={sectionRef} id="why" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Why Choose Promotion Hub">
          <SplitWords text="More Than Just" />{" "}
          <span className="serif-accent">
            <SplitWords text="Social Media Management." />
          </span>
        </SectionHeading>

        <ul className="mt-14 grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ title, icon: Icon }, i) => (
            <li
              key={title}
              data-stagger-card=""
              className={`reveal group relative overflow-hidden bg-card p-8 transition-colors duration-300 hover:bg-sun-soft/50 lg:border-b-0 ${
                i < 3 ? "border-b border-border" : ""
              } ${i < 2 ? "sm:border-b" : "sm:border-b-0"} ${
                i % 2 === 0 ? "sm:border-r sm:border-border" : ""
              } ${i < 3 ? "lg:border-r lg:border-border" : "lg:border-r-0"}`}
            >
              <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center justify-between">
                <span
                  className="why-float inline-flex rounded-full transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6"
                  style={{ "--delay": `${i * 220}ms` } as React.CSSProperties}
                >
                  <span className="icon-tile size-16 rounded-full transition-shadow duration-300 group-hover:ring-4 group-hover:ring-primary/35">
                    <Icon className="size-7 transition-transform duration-300 group-hover:scale-110" strokeWidth={2} aria-hidden="true" />
                  </span>
                </span>
                <span className="serif-accent text-4xl text-ink/55 transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="relative mt-10 text-2xl leading-tight font-extrabold tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">
                {title}
              </h3>
              <span
                className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
