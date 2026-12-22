import { useEffect, useRef } from "react";
import { Quote } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { homeTestimonials } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

export function HomeTestimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeItems = [...homeTestimonials, ...homeTestimonials];

  useSectionMotion(sectionRef, {
    stagger: 0.12,
    cardFrom: {
      y: 42,
      scale: 0.95,
    },
  });

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to("[data-testimonials-art]", {
          y: -28,
          rotation: -12,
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
    <section ref={sectionRef} className="relative isolate overflow-hidden py-12 sm:py-20 lg:py-24">
      <div className="glow -bottom-24 left-[-10%] -z-10 size-[28rem] opacity-30" aria-hidden="true" />
      <img
        data-testimonials-art=""
        src="/images/promo-3d-heart.jpg"
        alt=""
        width={500}
        height={500}
        loading="lazy"
        className="float-delayed pointer-events-none absolute top-6 right-6 -z-10 hidden aspect-square w-40 opacity-40 mix-blend-multiply lg:block"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Client Stories"
          sub="How local businesses turn consistent reels into walk-in customers and daily WhatsApp enquiries."
        >
          <SplitWords text="Trusted by" />{" "}
          <span className="serif-accent">
            <SplitWords text="Growing Local Brands" />
          </span>
        </SectionHeading>
      </div>

      {/* Continuous Left-to-Right Review Marquee */}
      <div
        className="relative mt-10 overflow-hidden py-4 sm:mt-14"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <ul className="marquee-ltr flex w-max gap-5 pr-5 sm:gap-6 sm:pr-6">
          {marqueeItems.map((item, idx) => (
            <li
              key={`${item.author}-${idx}`}
              aria-hidden={idx >= homeTestimonials.length}
              className="card-sheen group relative flex w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift sm:w-[375px] sm:p-8"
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
                <p className="mt-6 text-sm leading-relaxed text-foreground/90 sm:text-base">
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
