import { useEffect, useRef } from "react";
import { ArrowUpRight, Clapperboard, Flame, MessageSquareText, Sparkles, Store, UserCheck, type LucideIcon } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { homeFormats } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { Eyebrow, PillRouterLink } from "./shared";

const formatIcons: LucideIcon[] = [Store, UserCheck, Flame, Clapperboard, MessageSquareText, Sparkles];

export function HomeFormats() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 38,
      scale: 0.95,
    },
  });

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Oversized kinetic typography marquee driven by vertical scroll
      gsap.fromTo(
        "[data-formats-marquee]",
        { xPercent: 4 },
        {
          xPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to("[data-format-col='mid']", {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-ink px-4 py-16 text-background sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="glow -top-28 right-[-8%] -z-10 size-[34rem] opacity-30" aria-hidden="true" />
      <div className="glow -bottom-28 left-[-10%] -z-10 size-[28rem] opacity-20" aria-hidden="true" />

      {/* Scrubbed Kinetic Background Marquee */}
      <div className="pointer-events-none mb-10 overflow-hidden select-none sm:mb-14" aria-hidden="true">
        <p
          data-formats-marquee=""
          className="whitespace-nowrap text-5xl font-extrabold tracking-tighter text-background/[0.06] uppercase will-change-transform sm:text-7xl lg:text-8xl"
        >
          Plan · Shoot · Edit · Publish · Measure · Repeat · Plan · Shoot · Edit · Publish ·
        </p>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Eyebrow className="text-primary">Content Formats</Eyebrow>
            <h2 className="mt-4 text-3xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              <SplitWords text="What We" />{" "}
              <span className="serif-accent text-primary">
                <SplitWords text="Film & Publish" />
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-background/70 sm:text-lg">
              Practical reel and video styles designed to build local trust, showcase products, and drive WhatsApp messages.
            </p>
          </div>
          <PillRouterLink to="/industries" variant="sun" className="btn-sheen shrink-0 self-start px-6 py-3 lg:self-end">
            Explore 16+ Industries <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeFormats.map((item, idx) => {
            const Icon = formatIcons[idx % formatIcons.length] ?? Store;
            const isMiddleCol = idx % 3 === 1;
            return (
              <li
                key={item.title}
                data-stagger-card=""
                data-format-col={isMiddleCol ? "mid" : undefined}
                className="reveal card-sheen group relative overflow-hidden rounded-3xl border border-background/12 bg-background/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-background/[0.07]"
              >
                <span className="icon-tile size-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-background">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
