import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { homeHighlights } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function HomeHighlights() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.1,
    cardFrom: {
      y: 44,
      rotationX: 10,
      transformPerspective: 900,
    },
  });

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-highlights-art]",
        { y: 20, scale: 0.92, rotation: -6 },
        {
          y: -26,
          scale: 1.06,
          rotation: 6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
      <div className="glow -top-24 -left-32 -z-10 size-[30rem] opacity-35" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        {/* Sticky Storytelling Left Column (Tableside-inspired) */}
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Explore Promotion Hub"
            align="left"
            sub="Every part of your monthly social media engine—organized, transparent, and built for local growth."
          >
            <SplitWords text="Everything You Need," />{" "}
            <span className="serif-accent">
              <SplitWords text="Under One Roof" />
            </span>
          </SectionHeading>

          <div className="mt-8 hidden items-center justify-center lg:flex">
            <img
              data-highlights-art=""
              src="/images/promo-3d-chart.jpg"
              alt="3D golden growth analytics bars"
              width={500}
              height={500}
              loading="lazy"
              className="pointer-events-none aspect-square w-64 mix-blend-multiply will-change-transform"
            />
          </div>
        </div>

        {/* Right Column Cards */}
        <ul className="grid gap-5 sm:grid-cols-2">
          {homeHighlights.map((item, idx) => (
            <li key={item.to} data-stagger-card="" className="reveal">
              <Link
                to={item.to}
                className="card-sheen group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-[0.2em] text-amber uppercase">{item.eyebrow}</p>
                    <span className="serif-accent text-2xl text-ink/40 transition-colors group-hover:text-amber">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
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
