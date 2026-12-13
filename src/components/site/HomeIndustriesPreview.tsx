import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { featuredIndustries } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { PillRouterLink, SectionHeading } from "./shared";

export function HomeIndustriesPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.06,
    cardFrom: {
      y: 26,
      scale: 0.97,
    },
  });

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      // Gentle horizontal parallax drift between top & bottom rows on desktop without pinning
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          "[data-industry-row='top']",
          { x: -24 },
          {
            x: 24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          "[data-industry-row='bottom']",
          { x: 24 },
          {
            x: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        gsap.to("[data-industries-art]", {
          y: -30,
          rotation: 10,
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

  const topRow = featuredIndustries.slice(0, 4);
  const bottomRow = featuredIndustries.slice(4, 8);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="glow -top-20 right-[-12%] -z-10 size-[26rem] opacity-30" aria-hidden="true" />
      <img
        data-industries-art=""
        src="/images/promo-3d-megaphone.jpg"
        alt=""
        width={500}
        height={500}
        loading="lazy"
        className="float-slow pointer-events-none absolute top-4 left-4 -z-10 hidden aspect-square w-40 opacity-40 mix-blend-multiply lg:block"
      />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Industries We Serve"
            align="left"
            sub="Tailored reel hooks and visual storytelling across 16+ local and growing business verticals."
          >
            <SplitWords text="Built for" />{" "}
            <span className="serif-accent">
              <SplitWords text="Every Local Niche" />
            </span>
          </SectionHeading>
          <PillRouterLink
            to="/industries"
            variant="outline"
            className="shrink-0 self-start px-6 py-3 lg:self-end"
          >
            View All 16+ Industries <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <div className="mt-12 space-y-4">
          <ul data-industry-row="top" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topRow.map((item, idx) => (
              <li
                key={item.name}
                data-stagger-card=""
                className="reveal card-sheen group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
              >
                <div>
                  <span className="serif-accent text-2xl text-amber">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2.5 text-base font-extrabold tracking-tight text-foreground">{item.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.hook}</p>
                </div>
                <span className="mt-5 h-0.5 w-10 rounded-full bg-primary/70 transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>

          <ul data-industry-row="bottom" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bottomRow.map((item, idx) => (
              <li
                key={item.name}
                data-stagger-card=""
                className="reveal card-sheen group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
              >
                <div>
                  <span className="serif-accent text-2xl text-amber">
                    {String(idx + 5).padStart(2, "0")}
                  </span>
                  <p className="mt-2.5 text-base font-extrabold tracking-tight text-foreground">{item.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.hook}</p>
                </div>
                <span className="mt-5 h-0.5 w-10 rounded-full bg-primary/70 transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
