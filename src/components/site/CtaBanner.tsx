import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { SplitWords } from "./MotionPrimitives";
import { PillRouterLink } from "./shared";

const steps = ["Plan", "Create", "Post", "Grow"];

export function CtaBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-card]", {
        scale: 0.96,
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from("[data-split-word]", {
        yPercent: 80,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-5 py-12 sm:px-8">
      <div
        data-cta-card=""
        className="reveal bg-gradient-cta relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-lift sm:rounded-[2.5rem] sm:px-10 sm:py-24"
      >
        <h2 className="mx-auto max-w-4xl text-4xl leading-[1.04] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          <SplitWords text="Let's Grow" />{" "}
          <span className="serif-accent">
            <SplitWords text="Your Business." />
          </span>
        </h2>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-lg font-semibold sm:text-xl">
          {steps.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-4">
              {i > 0 ? <span className="text-ink/40">/</span> : null}
              {step}
            </span>
          ))}
        </p>
        <PillRouterLink to="/contact" variant="ink" className="btn-sheen mt-9 px-8 py-4 text-base">
          Start Your Growth Journey <ArrowUpRight className="size-4" />
        </PillRouterLink>
      </div>
    </section>
  );
}
