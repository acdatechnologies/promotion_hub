import { useRef } from "react";
import {
  BarChart3,
  CalendarCheck,
  Clapperboard,
  FileText,
  LayoutGrid,
  Scissors,
  Send,
  type LucideIcon,
} from "lucide-react";

import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

const services: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Professional Video Production",
    text: "High-quality shoots captured on your agreed shoot days with crisp framing and audio.",
    icon: Clapperboard,
  },
  {
    title: "Video Editing",
    text: "Clean cuts, captions, color grading and up to 2 revision rounds per video.",
    icon: Scissors,
  },
  {
    title: "Monthly Content Planning",
    text: "Structured themes, hooks and campaign topics mapped out before every month.",
    icon: LayoutGrid,
  },
  {
    title: "Video Script Writing",
    text: "Scroll-stopping scripts tailored around your brand voice, offers and audience.",
    icon: FileText,
  },
  {
    title: "Social Media Account Handling",
    text: "End-to-end daily management of your profiles, captions and channel hygiene.",
    icon: Send,
  },
  {
    title: "Video Publishing & Scheduling",
    text: "Approved reels and posts published right on schedule for consistent reach.",
    icon: CalendarCheck,
  },
  {
    title: "Monthly Performance Report",
    text: "Clear monthly insights on views, engagement and growth reviewed with you.",
    icon: BarChart3,
  },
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
          {services.map(({ title, text, icon: Icon }, i) => (
            <li
              key={title}
              data-stagger-card=""
              className={`reveal group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift ${
                i === services.length - 1
                  ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)] lg:col-span-1 lg:col-start-2 lg:max-w-none"
                  : ""
              }`}
            >
              <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-start justify-between">
                <span
                  className="why-float inline-flex rounded-full transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6"
                  style={{ "--delay": `${i * 180}ms` } as React.CSSProperties}
                >
                  <span className="icon-tile size-14 transition-shadow duration-300 group-hover:ring-4 group-hover:ring-primary/35">
                    <Icon className="size-6 transition-transform duration-300 group-hover:scale-110" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </span>
                <span className="serif-accent text-3xl leading-none text-ink/55 transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative mt-7">
                <h3 className="text-xl font-bold tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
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
