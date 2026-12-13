import { useEffect, useRef } from "react";
import { ArrowUpRight, Clapperboard, Flame, MessageSquareText, Sparkles, Store, UserCheck, type LucideIcon } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { homeFormats } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { PillRouterLink, SectionHeading } from "./shared";

const formatIcons: LucideIcon[] = [Store, UserCheck, Flame, Clapperboard, MessageSquareText, Sparkles];

export function HomeFormats() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 32,
      scale: 0.96,
    },
  });

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to("[data-format-col='mid']", {
          y: -18,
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
    <section ref={sectionRef} className="relative isolate overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="glow right-[-10%] bottom-[-15%] -z-10 size-[28rem] opacity-30" aria-hidden="true" />
      <img
        src="/images/promo-3d-play.jpg"
        alt=""
        width={500}
        height={500}
        loading="lazy"
        className="float-delayed pointer-events-none absolute -bottom-8 left-4 -z-10 hidden aspect-square w-40 opacity-30 mix-blend-multiply lg:block"
      />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Content Formats"
            align="left"
            sub="Practical reel and video styles designed to build local trust, showcase products, and drive WhatsApp messages."
          >
            <SplitWords text="What We" />{" "}
            <span className="serif-accent">
              <SplitWords text="Film & Publish" />
            </span>
          </SectionHeading>
          <PillRouterLink to="/industries" variant="outline" className="shrink-0 self-start px-6 py-3 lg:self-end">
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
                className="reveal card-sheen group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
              >
                <span className="icon-tile size-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
