import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Star } from "lucide-react";

import { formatRupees, includedInEvery, packages } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading, pillClass } from "./shared";

export function Packages({ onChoose }: { onChoose?: (name: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 42,
      scale: 0.95,
    },
  });

  return (
    <section ref={sectionRef} id="packages" className="relative scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[88rem]">
        <SectionHeading
          eyebrow="Growth Packages"
          sub="Find the right plan to take your business forward."
        >
          <SplitWords text="Choose Your" />{" "}
          <span className="serif-accent">
            <SplitWords text="Growth Package" />
          </span>
        </SectionHeading>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {packages.map((pkg) => (
            <li
              key={pkg.name}
              data-stagger-card=""
              data-testid={`package-${pkg.name.toLowerCase()}`}
              className={cn(
                "reveal group relative flex flex-col rounded-[2rem] border p-7 transition-all duration-500 ease-out hover:-translate-y-2.5 hover:scale-[1.015] hover:border-gold hover:shadow-lift",
                pkg.featured
                  ? "border-gold bg-gradient-to-b from-sun-soft to-card shadow-lift ring-3 ring-primary/50 hover:ring-primary/80"
                  : "border-border bg-card shadow-soft",
              )}
            >
              {/* Inner clipped layer for ambient glow & diagonal sheen */}
              <div className="card-sheen pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
                <div className="absolute -top-20 -right-20 size-44 rounded-full bg-primary/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {pkg.featured ? (
                <span className="absolute -top-3.5 left-7 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-background transition-transform duration-300 group-hover:scale-105">
                  <Star className="size-3 fill-primary text-primary transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125" aria-hidden="true" /> Featured
                </span>
              ) : null}
              <h3 className="relative z-10 text-sm font-bold tracking-[0.25em] uppercase transition-all duration-300 group-hover:tracking-[0.28em] group-hover:text-amber">
                {pkg.name}
              </h3>
              <p className="relative z-10 mt-5 flex origin-left items-baseline gap-1.5 transition-transform duration-300 group-hover:scale-[1.03]">
                <span className="text-4xl font-extrabold tracking-tight">{formatRupees(pkg.price)}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </p>
              <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 text-center">
                <p className="rounded-2xl border border-border bg-background/70 px-2 py-3 transition-all duration-300 group-hover:border-gold/70 group-hover:bg-sun-soft/50">
                  <span className="serif-accent block text-3xl leading-none transition-transform duration-300 group-hover:scale-110">{pkg.videosPerMonth}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">videos/month</span>
                </p>
                <p className="rounded-2xl border border-border bg-background/70 px-2 py-3 transition-all duration-300 group-hover:border-gold/70 group-hover:bg-sun-soft/50">
                  <span className="serif-accent block text-3xl leading-none transition-transform duration-300 group-hover:scale-110">{pkg.videosPerWeek}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">videos/week</span>
                </p>
              </div>
              <ul className="relative z-10 mt-6 flex-1 space-y-3 text-sm">
                {pkg.extras.map((extra) => (
                  <li key={extra} className="flex items-start gap-2.5 transition-transform duration-300 group-hover:translate-x-0.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                search={{ package: pkg.name }}
                onClick={() => onChoose?.(pkg.name)}
                className={pillClass(
                  pkg.featured ? "ink" : "outline",
                  cn(
                    "btn-sheen relative z-10 mt-7 w-full",
                    !pkg.featured && "group-hover:border-ink group-hover:bg-ink group-hover:text-background",
                  ),
                )}
              >
                Choose {pkg.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 rounded-[2rem] border border-border bg-card p-7 shadow-soft sm:p-10">
          <h3 className="text-2xl font-extrabold tracking-tight">
            Every package <span className="serif-accent">includes</span>
          </h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {includedInEvery.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium">
                <Check className="mt-0.5 size-4 shrink-0 text-amber" strokeWidth={3} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
