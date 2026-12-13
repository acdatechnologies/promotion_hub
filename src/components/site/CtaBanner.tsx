import { ArrowUpRight } from "lucide-react";

import type { CSSProperties } from "react";
import { PillRouterLink, Sparkle } from "./shared";

const steps = ["Plan", "Create", "Publish", "Measure"];

export function CtaBanner() {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="reveal bg-gradient-cta relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-5 py-16 text-center shadow-lift sm:rounded-[2.5rem] sm:px-6 sm:py-28 lg:py-32">
        <div className="absolute -top-40 -left-40 -z-10 size-[30rem] rounded-full border border-ink/15" aria-hidden="true" />
        <div className="absolute -top-24 -left-24 -z-10 size-[22rem] rounded-full border border-dashed border-ink/15" aria-hidden="true" />
        <div className="absolute -right-48 -bottom-48 -z-10 size-[36rem] rounded-full border border-ink/15" aria-hidden="true" />
        <div className="absolute -right-28 -bottom-28 -z-10 size-[24rem] rounded-full border border-ink/10" aria-hidden="true" />
        <Sparkle className="sparkle-twinkle absolute top-12 right-[22%] size-7 text-background" />
        <Sparkle className="sparkle-twinkle absolute bottom-16 left-[18%] size-5 text-background" />

        <img src="/images/promo-3d-megaphone.jpg" alt="" width={720} height={720} loading="lazy"
          style={{ "--tilt": "-8deg" } as CSSProperties}
          className="float-slow pointer-events-none absolute top-2 left-0 -z-10 aspect-square w-20 mix-blend-multiply sm:top-4 sm:w-48 lg:left-10 lg:w-60" />
        <img src="/images/promo-3d-play.jpg" alt="" width={720} height={720} loading="lazy"
          style={{ "--tilt": "8deg" } as CSSProperties}
          className="float-delayed pointer-events-none absolute top-2 right-0 -z-10 aspect-square w-20 mix-blend-multiply sm:w-40 lg:right-14 lg:w-52" />
        <img src="/images/promo-3d-heart.jpg" alt="" width={720} height={720} loading="lazy"
          style={{ "--tilt": "4deg" } as CSSProperties}
          className="float-slow pointer-events-none absolute right-2 bottom-0 -z-10 aspect-square w-20 mix-blend-multiply sm:w-40 lg:right-28 lg:w-48" />

        <h2 className="mx-auto max-w-4xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
          Let's Grow <span className="serif-accent">Your Business.</span>
        </h2>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-lg font-semibold sm:text-2xl">
          {steps.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-4">
              {i > 0 ? <span className="serif-accent text-ink/50">+</span> : null}
              {step}
            </span>
          ))}
        </p>
        <PillRouterLink to="/contact" variant="ink" className="btn-sheen mt-10 px-8 py-4 text-base">
          Start Your Growth Journey <ArrowUpRight className="size-4" />
        </PillRouterLink>
      </div>
    </section>
  );
}
