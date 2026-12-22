import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { SplitWords } from "./MotionPrimitives";
import { PillRouterLink, Sparkle } from "./shared";

const steps = ["Plan", "Create", "Post", "Grow"];

export function CtaBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-card]", {
        scale: 0.94,
        y: 36,
        duration: 0.85,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from("[data-split-word]", {
        yPercent: 90,
        duration: 0.65,
        stagger: 0.045,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Multi-speed scroll parallax on the 3D artwork
      gsap.to("[data-cta-art='left']", {
        y: -36,
        rotation: -14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-cta-art='right']", {
        y: 30,
        rotation: 16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-cta-art='bottom']", {
        y: -24,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Gentle sonar pulse on the concentric banner rings (desktop & mobile)
      gsap.to("[data-cta-ring='pulse']", {
        scale: 1.08,
        opacity: 0.75,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.8,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-5 py-10 sm:px-8">
      <div
        data-cta-card=""
        className="reveal bg-gradient-cta relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-5 py-16 text-center shadow-lift sm:rounded-[2.5rem] sm:px-6 sm:py-28 lg:py-32"
      >
        <div
          data-cta-ring="pulse"
          className="spin-slow pointer-events-none absolute -top-24 -left-24 -z-10 size-[19rem] rounded-full border border-ink/20 sm:-top-40 sm:-left-40 sm:size-[30rem]"
          aria-hidden="true"
        >
          <span className="absolute -bottom-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-ink/35" />
        </div>
        <div
          data-cta-ring="pulse"
          className="spin-reverse-slow pointer-events-none absolute -top-14 -left-14 -z-10 size-[14rem] rounded-full border border-dashed border-ink/25 sm:-top-24 sm:-left-24 sm:size-[22rem]"
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -right-1.5 size-2 -translate-y-1/2 rounded-full bg-background/80 shadow-icon" />
        </div>
        <div
          data-cta-ring="pulse"
          className="spin-slow pointer-events-none absolute -right-28 -bottom-28 -z-10 size-[22rem] rounded-full border border-ink/20 sm:-right-48 sm:-bottom-48 sm:size-[36rem]"
          aria-hidden="true"
        >
          <span className="absolute -top-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-ink/35" />
        </div>
        <div
          data-cta-ring="pulse"
          className="spin-reverse-slow pointer-events-none absolute -right-16 -bottom-16 -z-10 size-[15rem] rounded-full border border-dashed border-ink/20 sm:-right-28 sm:-bottom-28 sm:size-[24rem]"
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -left-1.5 size-2 -translate-y-1/2 rounded-full bg-background/80 shadow-icon" />
        </div>
        <Sparkle className="sparkle-twinkle absolute top-12 right-[22%] size-7 text-background" />
        <Sparkle className="sparkle-twinkle absolute bottom-16 left-[18%] size-5 text-background" />

        <img
          data-cta-art="left"
          src="/images/promo-3d-megaphone.jpg"
          alt=""
          width={720}
          height={720}
          loading="lazy"
          style={{ "--tilt": "-8deg" } as CSSProperties}
          className="float-slow pointer-events-none absolute top-2 left-0 -z-10 aspect-square w-20 mix-blend-multiply sm:top-4 sm:w-48 lg:left-10 lg:w-60"
        />
        <img
          data-cta-art="right"
          src="/images/promo-3d-play.jpg"
          alt=""
          width={720}
          height={720}
          loading="lazy"
          style={{ "--tilt": "8deg" } as CSSProperties}
          className="float-delayed pointer-events-none absolute top-2 right-0 -z-10 aspect-square w-20 mix-blend-multiply sm:w-40 lg:right-14 lg:w-52"
        />
        <img
          data-cta-art="bottom"
          src="/images/promo-3d-heart.jpg"
          alt=""
          width={720}
          height={720}
          loading="lazy"
          style={{ "--tilt": "4deg" } as CSSProperties}
          className="float-slow pointer-events-none absolute right-2 bottom-0 -z-10 aspect-square w-20 mix-blend-multiply sm:w-40 lg:right-28 lg:w-48"
        />

        <h2 className="mx-auto max-w-4xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
          <SplitWords text="Let's Grow" />
          <br />
          <span className="serif-accent">
            <SplitWords text="Your Business." />
          </span>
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
