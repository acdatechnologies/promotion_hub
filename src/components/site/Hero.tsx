import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Play, Sparkles, TrendingUp } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { Eyebrow, PillRouterLink, Sparkle } from "./shared";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed scroll parallax for background glows, orbital rings, and 3D showcase
      gsap.to("[data-hero-parallax='slow']", {
        yPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-parallax='fast']", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-ring]", {
        scale: 1.08,
        y: -45,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (showcaseRef.current) {
        gsap.to(showcaseRef.current, {
          y: -48,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.to("[data-hero-copy]", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    // Subtle 3D perspective tilt on desktop hover over the showcase
    const showcase = showcaseRef.current;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let cleanupTilt: (() => void) | undefined;

    if (showcase && isFinePointer) {
      const rx = gsap.quickTo(showcase, "rotationX", { duration: 0.45, ease: "power2.out" });
      const ry = gsap.quickTo(showcase, "rotationY", { duration: 0.45, ease: "power2.out" });
      gsap.set(showcase, { transformPerspective: 1100 });

      const onMove = (e: PointerEvent) => {
        const rect = showcase.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rx(-ny * 7);
        ry(nx * 9);
      };

      const onLeave = () => {
        rx(0);
        ry(0);
      };

      showcase.addEventListener("pointermove", onMove, { passive: true });
      showcase.addEventListener("pointerleave", onLeave);
      cleanupTilt = () => {
        showcase.removeEventListener("pointermove", onMove);
        showcase.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      cleanupTilt?.();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative isolate overflow-hidden">
      <div
        data-hero-parallax="slow"
        className="glow pulse-glow -top-24 right-[-10%] -z-10 size-[42rem] opacity-70"
        aria-hidden="true"
      />
      <div
        data-hero-parallax="fast"
        className="glow pulse-glow bottom-[-30%] left-[-15%] -z-10 size-[30rem] opacity-40"
        aria-hidden="true"
      />
      <div
        data-hero-ring=""
        className="spin-slow pointer-events-none absolute top-12 -right-20 -z-10 size-[18rem] rounded-full border border-amber/30 sm:top-20 sm:-right-10 sm:size-[26rem] lg:top-24 lg:right-[8%] lg:size-[34rem]"
        aria-hidden="true"
      >
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-primary shadow-icon" />
      </div>
      <div
        data-hero-ring=""
        className="spin-reverse-slow pointer-events-none absolute top-24 -right-8 -z-10 size-[12rem] rounded-full border border-dashed border-amber/35 sm:top-32 sm:right-2 sm:size-[18rem] lg:top-40 lg:right-[14%] lg:size-[22rem]"
        aria-hidden="true"
      >
        <span className="absolute -bottom-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-amber" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 pb-20 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pt-20 lg:pb-24">
        <div data-hero-copy="" className="relative will-change-transform">
          <Sparkle className="sparkle-twinkle absolute -top-8 left-[62%] size-6" />
          <div className="hero-enter" style={{ "--delay": "0ms" } as CSSProperties}>
            <Eyebrow>Your Neighborhood Social Media Partner</Eyebrow>
          </div>
          <h1
            className="hero-enter mt-6 text-[2.25rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl xl:text-[4.65rem]"
            style={{ "--delay": "90ms" } as CSSProperties}
          >
            Your <span className="serif-accent">Business</span>
            <br />
            <span className="relative inline-block">
              <span className="serif-accent relative z-10">Deserves</span>
              <span
                className="highlight-sweep absolute inset-x-0 bottom-[0.12em] -z-0 h-[0.32em] rounded-full bg-primary"
                aria-hidden="true"
              />
            </span>
            <br />
            To Be the Next Big Thing.
          </h1>
          <p
            className="hero-enter mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            We help businesses grow their digital presence through creative video production,
            strategic content planning and professional social media management.
          </p>
          <div
            className="hero-enter mt-9 flex flex-wrap gap-3"
            style={{ "--delay": "270ms" } as CSSProperties}
          >
            <PillRouterLink to="/services" className="btn-sheen px-7 py-3.5 text-base">
              Explore Our Services <ArrowRight className="size-4" />
            </PillRouterLink>
            <PillRouterLink to="/contact" variant="ink" className="btn-sheen px-7 py-3.5 text-base">
              Get Started <ArrowUpRight className="size-4" />
            </PillRouterLink>
          </div>
          <p
            className="hero-enter mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold tracking-wide text-foreground/70"
            style={{ "--delay": "360ms" } as CSSProperties}
          >
            <span>Plan</span>
            <span className="text-amber">+</span>
            <span>Create</span>
            <span className="text-amber">+</span>
            <span>Post</span>
            <span className="text-amber">+</span>
            <span>Grow</span>
          </p>
        </div>

        {/* Layered 3D Brand Showcase */}
        <div
          ref={showcaseRef}
          className="hero-enter relative mx-auto min-h-[340px] w-full max-w-[29rem] will-change-transform sm:aspect-square lg:max-w-none"
          style={{ "--delay": "160ms" } as CSSProperties}
        >
          <Sparkle className="sparkle-twinkle absolute top-3 left-4 z-20 size-6" />
          <Sparkle
            className="sparkle-twinkle absolute right-6 bottom-12 z-20 size-4 text-amber"
            style={{ animationDelay: "1.2s" } as CSSProperties}
          />

          {/* Central Dark Glass Studio Card */}
          <div className="absolute inset-x-4 top-10 bottom-10 z-10 flex flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-ink p-5 text-background shadow-lift sm:inset-x-14 sm:top-14 sm:bottom-12 sm:rounded-[2.25rem] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
                <span className="size-2 animate-pulse rounded-full bg-primary" />
                Studio Active
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-background/70">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                Reels &amp; Shorts
              </span>
            </div>

            {/* Animated Growth Bars */}
            <div className="my-auto py-3 sm:py-4">
              <div className="flex items-end justify-between gap-2 px-1 sm:gap-2.5">
                {[38, 54, 46, 72, 65, 92, 100].map((height, idx) => (
                  <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      className="bar-grow w-full rounded-t-xl bg-gradient-to-t from-amber via-primary to-sun-soft"
                      style={
                        {
                          height: `${Math.round(height * 0.95)}px`,
                          "--delay": `${260 + idx * 70}ms`,
                        } as CSSProperties
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 h-px w-full bg-background/15" />
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl bg-background/8 px-4 py-3 backdrop-blur-sm">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-background/60 uppercase">
                  Monthly Reach
                </p>
                <p className="text-xl font-extrabold tracking-tight text-background">
                  +340% <span className="serif-accent text-primary">Growth</span>
                </p>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-primary text-ink shadow-icon">
                <TrendingUp className="size-5" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Floating 3D Megaphone (top-left) */}
          <img
            src="/images/promo-3d-megaphone.jpg"
            alt="3D golden megaphone"
            width={500}
            height={500}
            fetchPriority="high"
            style={{ "--tilt": "-10deg" } as CSSProperties}
            className="float-slow pointer-events-none absolute -top-2 -left-2 z-20 aspect-square w-24 mix-blend-multiply sm:-top-6 sm:-left-6 sm:w-44 lg:w-48"
          />

          {/* Floating 3D Play Button (top-right) */}
          <img
            src="/images/promo-3d-play.jpg"
            alt="3D golden video play button"
            width={500}
            height={500}
            fetchPriority="high"
            style={{ "--tilt": "10deg" } as CSSProperties}
            className="float-delayed pointer-events-none absolute top-2 -right-2 z-20 aspect-square w-20 mix-blend-multiply sm:top-0 sm:-right-6 sm:w-40"
          />

          {/* Floating 3D Heart Bubble (bottom-left) */}
          <img
            src="/images/promo-3d-heart.jpg"
            alt="3D golden social engagement heart"
            width={500}
            height={500}
            fetchPriority="high"
            style={{ "--tilt": "-6deg" } as CSSProperties}
            className="float-delayed pointer-events-none absolute -bottom-2 -left-1 z-20 aspect-square w-20 mix-blend-multiply sm:-bottom-6 sm:left-0 sm:w-40"
          />

          {/* Floating Mini Reel Pill (bottom-right) */}
          <div className="float-slow absolute right-0 bottom-2 z-20 flex items-center gap-2.5 rounded-full border border-border bg-card/95 px-4 py-2.5 shadow-lift backdrop-blur-md sm:right-2 sm:bottom-4">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-ink">
              <Play className="size-3.5 fill-current" aria-hidden="true" />
            </span>
            <div className="pr-1">
              <p className="text-xs font-bold leading-none text-foreground">4K Video Shoot</p>
              <p className="mt-1 text-[11px] leading-none text-muted-foreground">Script to Publish</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
