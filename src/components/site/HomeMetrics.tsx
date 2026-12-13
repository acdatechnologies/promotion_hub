import { useEffect, useRef } from "react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { homeMetrics } from "@/lib/site-data";

export function HomeMetrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-metric-card]", {
        y: 24,
        scale: 0.96,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="Promotion Hub impact metrics" className="px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <dl className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {homeMetrics.map((item) => (
            <div
              key={item.label}
              data-metric-card=""
              className="card-sheen group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-sun-soft/45 hover:shadow-lift sm:p-7"
            >
              <dt className="text-[10px] font-bold tracking-[0.16em] text-amber uppercase sm:text-xs sm:tracking-[0.18em]">
                {item.label}
              </dt>
              <dd className="mt-2.5 text-2xl font-extrabold tracking-tight text-foreground sm:mt-3 sm:text-4xl">
                {item.value}
              </dd>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
