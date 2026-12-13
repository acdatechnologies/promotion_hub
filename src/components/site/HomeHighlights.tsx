import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { homeHighlights } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function HomeHighlights() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.1,
    cardFrom: {
      y: 44,
      rotationX: 12,
      transformPerspective: 900,
    },
  });

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="glow -top-24 -left-32 -z-10 size-[28rem] opacity-35" aria-hidden="true" />
      <img
        src="/images/promo-3d-chart.jpg"
        alt=""
        width={500}
        height={500}
        loading="lazy"
        className="float-slow pointer-events-none absolute -top-8 right-2 -z-10 hidden aspect-square w-44 opacity-35 mix-blend-multiply lg:block"
      />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Explore Promotion Hub"
          sub="Every part of your monthly social media engine—organized, transparent, and built for local growth."
        >
          <SplitWords text="Everything You Need," />{" "}
          <span className="serif-accent">
            <SplitWords text="Under One Roof" />
          </span>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeHighlights.map((item) => (
            <li key={item.to} data-stagger-card="" className="reveal">
              <Link
                to={item.to}
                className="card-sheen group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift"
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-amber uppercase">{item.eyebrow}</p>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-amber">
                  {item.cta}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
