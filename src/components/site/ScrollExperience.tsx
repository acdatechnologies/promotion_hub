import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { processSteps } from "@/lib/site-data";
import { PillRouterLink } from "./shared";

const LazyScroll3DScene = lazy(() =>
  import("./Scroll3DScene").then((mod) => ({ default: mod.Scroll3DScene })),
);

const stageCaptions = [
  { badge: "Scene 01 · Blueprint", accent: "Strategy" },
  { badge: "Scene 02 · Production", accent: "Craft" },
  { badge: "Scene 03 · Distribution", accent: "Reach" },
  { badge: "Scene 04 · Analytics", accent: "Growth" },
] as const;

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function ScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [mounted, setMounted] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    setMounted(true);
    setWebglReady(hasWebGLSupport());

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const checkCompact = () => setIsCompact(window.innerWidth < 1024);
    checkCompact();

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);
    window.addEventListener("resize", checkCompact);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", checkCompact);
    };
  }, []);

  useEffect(() => {
    if (!mounted || reducedMotion || isCompact || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
      const dots = dotRefs.current.filter(Boolean) as HTMLDivElement[];

      // Initial state: Stage 0 visible, others hidden below
      stages.forEach((el, idx) => {
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 40,
          scale: idx === 0 ? 1 : 0.96,
          pointerEvents: idx === 0 ? "auto" : "none",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isCompact ? "+=220%" : "+=300%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
            }

            const idx = Math.min(processSteps.length - 1, Math.floor(p * processSteps.length));
            setActiveStage((prev) => (prev !== idx ? idx : prev));

            dots.forEach((dot, dIdx) => {
              dot.dataset["active"] = dIdx === idx ? "true" : "false";
            });
          },
        },
      });

      // Synchronized text/heading transitions across the 4 scenes
      for (let i = 0; i < stages.length - 1; i++) {
        const current = stages[i];
        const next = stages[i + 1];
        if (!current || !next) continue;
        const position = i;

        tl.to(
          current,
          {
            opacity: 0,
            y: -36,
            scale: 0.96,
            pointerEvents: "none",
            duration: 0.45,
            ease: "power2.inOut",
          },
          position + 0.55,
        ).fromTo(
          next,
          {
            opacity: 0,
            y: 40,
            scale: 0.96,
            pointerEvents: "none",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            pointerEvents: "auto",
            duration: 0.45,
            ease: "power2.out",
          },
          position + 0.72,
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [mounted, reducedMotion, isCompact]);

  // On mobile/tablet: non-pinned ScrollTrigger drives horse gallop smoothly on scroll
  useEffect(() => {
    if (!mounted || reducedMotion || !isCompact || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 90%",
        end: "bottom 15%",
        scrub: 0.6,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [mounted, reducedMotion, isCompact]);

  // Also sync 3D progress when user taps a stage pill on mobile/tablet
  useEffect(() => {
    if (isCompact) {
      progressRef.current = (activeStage + 0.5) / processSteps.length;
    }
  }, [isCompact, activeStage]);

  if (isCompact && !reducedMotion) {
    const active = processSteps[activeStage] ?? processSteps[0];
    const caption = stageCaptions[activeStage] ?? stageCaptions[0];

    return (
      <section ref={sectionRef} aria-label="Our 4-step growth engine" className="px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border border-ink/15 bg-ink text-background shadow-lift">
          {/* Top badge */}
          <div className="flex items-center justify-between gap-2 px-5 pt-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-ink/60 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" />
              4-Stage Growth Engine
            </div>
            <span className="text-xs font-semibold tracking-widest text-background/65">
              {String(activeStage + 1).padStart(2, "0")} / 04
            </span>
          </div>

          {/* Dedicated 3D Angel Horse viewport */}
          <div className="relative h-[270px] w-full sm:h-[340px]">
            {mounted && webglReady ? (
              <Suspense
                fallback={
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, rgba(250, 204, 21, 0.16), transparent 65%)",
                    }}
                  />
                }
              >
                <LazyScroll3DScene
                  progressRef={progressRef}
                  isCompact={isCompact}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            ) : null}
          </div>

          {/* Interactive Stage Selector Pills */}
          <div className="grid grid-cols-4 gap-1.5 px-4" role="tablist" aria-label="Growth stages">
            {processSteps.map((s, idx) => {
              const isSelected = idx === activeStage;
              return (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStage(idx)}
                  className={`rounded-xl border px-2 py-2 text-center text-[11px] font-bold transition-all ${
                    isSelected
                      ? "border-primary bg-primary text-ink"
                      : "border-background/15 bg-background/5 text-background/70"
                  }`}
                >
                  {s.title}
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div key={activeStage} className="hero-enter px-5 pt-5 pb-6">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              {caption.badge}
            </p>
            <h2 className="mt-1.5 text-3xl leading-[1.05] font-extrabold tracking-tight text-background">
              {active.title}. <span className="serif-accent text-primary">{caption.accent}</span>
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-background/90">{active.subtitle}</p>
            <p className="mt-2 text-xs leading-relaxed text-background/75">{active.description}</p>

            <div className="mt-5">
              <PillRouterLink to="/packages" variant="sun" className="btn-sheen w-full py-3 text-xs">
                View Growth Packages <ArrowUpRight className="size-4" />
              </PillRouterLink>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (reducedMotion) {
    return (
      <section aria-label="Our 4-step growth engine" className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink p-8 text-background shadow-lift sm:p-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              How Promotion Hub Works
            </p>
            <h2 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              From First Script to <span className="serif-accent text-primary">Measurable Growth</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className="rounded-3xl border border-background/12 bg-background/5 p-6 backdrop-blur-sm"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  {stageCaptions[i]?.badge}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{step.title}</h3>
                <p className="mt-1 text-sm font-semibold text-primary/90">{step.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-background/75">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive 3D Growth Engine"
      className="relative h-[100svh] w-full overflow-hidden px-3 py-3 sm:px-6 sm:py-5"
    >
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/15 bg-ink text-background shadow-lift sm:rounded-[2.5rem]">
        {/* Real-time WebGL 3D Canvas */}
        <div className="absolute inset-0 z-0">
          {mounted && webglReady ? (
            <Suspense
              fallback={
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      "radial-gradient(circle at 60% 45%, rgba(250, 204, 21, 0.16), transparent 60%)",
                  }}
                />
              }
            >
              <LazyScroll3DScene
                progressRef={progressRef}
                isCompact={isCompact}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(circle at 60% 45%, rgba(250, 204, 21, 0.18), transparent 60%)",
              }}
            />
          )}
          {/* Subtle readability vignette on the left for text contrast */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-transparent sm:from-ink/80 sm:via-ink/25"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent sm:h-36 sm:from-ink/80 sm:via-ink/25"
            aria-hidden="true"
          />
        </div>

        {/* Top Bar: Eyebrow + Stage Pills */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 pt-6 sm:px-10 sm:pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-ink/60 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur-md">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            Our 4-Stage Growth Engine
          </div>

          <div className="hidden items-center gap-2 sm:flex" aria-hidden="true">
            {processSteps.map((s, idx) => (
              <div
                key={s.step}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                data-active={idx === activeStage ? "true" : "false"}
                className="flex items-center gap-2 rounded-full border border-background/15 bg-ink/55 px-3 py-1 text-xs font-semibold text-background/60 backdrop-blur-md transition-all duration-300 data-[active=true]:border-primary/60 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
              >
                <span>{s.step}</span>
                <span>{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Stage: Synchronized Scroll Headings & Descriptions */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 pb-3 sm:my-auto sm:px-10 sm:pb-0">
          <div className="relative min-h-[12.5rem] max-w-xl sm:min-h-[18rem]">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                ref={(el) => {
                  stageRefs.current[i] = el;
                }}
                className="absolute inset-0 flex flex-col justify-end sm:justify-center"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <p className="text-[11px] font-bold tracking-[0.22em] text-primary uppercase sm:text-sm">
                  {stageCaptions[i]?.badge}
                </p>
                <h2 className="mt-2 text-3xl leading-[1.02] font-extrabold tracking-tight text-background sm:mt-3 sm:text-6xl lg:text-7xl">
                  {step.title}.{" "}
                  <span className="serif-accent text-primary">{stageCaptions[i]?.accent}</span>
                </h2>
                <p className="mt-2 text-sm font-semibold text-background/90 sm:mt-3 sm:text-lg">
                  {step.subtitle}
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-background/75 sm:mt-3 sm:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Progress Scrub Rail + CTA */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 pb-6 sm:px-10 sm:pb-8">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold tracking-widest text-background/65 uppercase">
              {String(activeStage + 1).padStart(2, "0")} / 04
            </span>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-background/15 sm:w-48">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-amber via-primary to-sun-soft"
                style={{ transform: "scaleX(0.03)" }}
              />
            </div>
          </div>

          <PillRouterLink
            to="/packages"
            variant="sun"
            className="btn-sheen px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
          >
            View Growth Packages <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>
      </div>
    </section>
  );
}
