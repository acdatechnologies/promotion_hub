import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

import { growthStorySlides } from "@/lib/site-data";
import { PillRouterLink } from "./shared";

export function ScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const textSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [mounted, setMounted] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    setMounted(true);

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
    if (!mounted || reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const total = growthStorySlides.length;

    const ctx = gsap.context(() => {
      const textSlides = textSlideRefs.current.filter(Boolean) as HTMLDivElement[];
      const mediaSlides = mediaSlideRefs.current.filter(Boolean) as HTMLDivElement[];

      textSlides.forEach((el, idx) => {
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 18,
          filter: idx === 0 ? "blur(0px)" : "blur(4px)",
          pointerEvents: idx === 0 ? "auto" : "none",
        });
      });

      mediaSlides.forEach((el, idx) => {
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          scale: idx === 0 ? 1 : 1.06,
          filter: idx === 0 ? "blur(0px)" : "blur(8px)",
          zIndex: idx === 0 ? 2 : 1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isCompact ? "+=280%" : "+=340%",
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(1 / total, p)})`;
            }
            const idx = Math.min(total - 1, Math.floor(p * total));
            setActiveStage((prev) => (prev !== idx ? idx : prev));
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 0; i < total - 1; i++) {
        const curText = textSlides[i];
        const nextText = textSlides[i + 1];
        const curMedia = mediaSlides[i];
        const nextMedia = mediaSlides[i + 1];
        if (!curText || !nextText || !curMedia || !nextMedia) continue;

        const pos = i;

        tl.to(
          curText,
          {
            opacity: 0,
            y: -18,
            filter: "blur(4px)",
            pointerEvents: "none",
            duration: 0.45,
            ease: "power2.inOut",
          },
          pos + 0.4,
        )
          .fromTo(
            nextText,
            {
              opacity: 0,
              y: 18,
              filter: "blur(4px)",
              pointerEvents: "none",
            },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              pointerEvents: "auto",
              duration: 0.5,
              ease: "power2.out",
            },
            pos + 0.55,
          )
          .to(
            curMedia,
            {
              opacity: 0,
              scale: 1.08,
              filter: "blur(8px)",
              zIndex: 1,
              duration: 0.65,
              ease: "power1.inOut",
            },
            pos + 0.35,
          )
          .fromTo(
            nextMedia,
            {
              opacity: 0,
              scale: 1.06,
              filter: "blur(6px)",
              zIndex: 2,
            },
            {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              zIndex: 2,
              duration: 0.65,
              ease: "power1.out",
            },
            pos + 0.35,
          );
      }
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [mounted, reducedMotion, isCompact]);

  function jumpToStep(index: number) {
    const st = triggerRef.current;
    if (!st) return;
    const targetProgress = index / Math.max(1, growthStorySlides.length - 1);
    const targetScroll = st.start + (st.end - st.start) * Math.min(0.99, targetProgress + 0.01);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  }

  if (reducedMotion) {
    return (
      <section aria-label="How Promotion Hub Grows Your Business" className="px-4 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink p-6 text-background shadow-lift sm:rounded-[2.5rem] sm:p-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              From Invisible to Unstoppable
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              How Your Business <span className="serif-accent text-primary">Grows With Us</span>
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {growthStorySlides.map((slide) => (
              <div
                key={slide.step}
                className="overflow-hidden rounded-3xl border border-background/12 bg-background/5 p-5 backdrop-blur-sm"
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
                <p className="mt-4 text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  {slide.step}. {slide.label}
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight">{slide.headline}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-background/75">
                  {slide.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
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
      data-scroll-story-section=""
      aria-label="How Promotion Hub Grows Your Business"
      className="relative h-[100svh] w-full overflow-hidden px-3 py-3 sm:px-6 sm:py-5"
    >
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/15 bg-ink text-background shadow-lift sm:rounded-[2.5rem]">
        {/* Ambient Studio Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 72% 48%, rgba(250, 204, 21, 0.14), transparent 55%), radial-gradient(circle at 18% 82%, rgba(250, 204, 21, 0.08), transparent 45%)",
          }}
          aria-hidden="true"
        />

        {/* Top Bar: Eyebrow + 7 Interactive Step Pills */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 pt-4 sm:px-10 sm:pt-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur-md sm:text-xs">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            Our 7-Step Growth Story
          </div>

          <div className="relative flex items-center gap-1.5 sm:gap-2">
            {/* Subtle connecting thread behind the 7 step pills */}
            <div
              className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-background/15"
              aria-hidden="true"
            />
            {growthStorySlides.map((slide, idx) => {
              const isActive = activeStage === idx;
              const isPast = idx < activeStage;
              return (
                <button
                  key={slide.step}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  aria-label={`Jump to step ${slide.step}: ${slide.label}`}
                  className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider transition-all sm:px-3 ${
                    isActive
                      ? "bg-primary text-ink shadow-sm ring-2 ring-primary/30"
                      : isPast
                        ? "border border-primary/50 bg-ink text-primary"
                        : "border border-background/15 bg-ink text-background/60 hover:border-primary/50 hover:text-background"
                  }`}
                >
                  {slide.step}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Stage: Story Copy (Left) + Sliding 3D Scene Frame (Right) */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-4 px-5 py-2 sm:gap-8 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left: Sliding Text Panels */}
          <div className="relative order-2 min-h-[220px] sm:min-h-[260px] lg:order-1 lg:min-h-[340px]">
            {growthStorySlides.map((slide, idx) => (
              <div
                key={slide.step}
                ref={(el) => {
                  textSlideRefs.current[idx] = el;
                }}
                className="absolute inset-0 flex flex-col justify-center"
                aria-hidden={activeStage !== idx}
              >
                <span className="text-xs font-extrabold tracking-[0.22em] text-primary uppercase sm:text-sm">
                  {slide.step}. {slide.label}
                </span>

                <h2 className="mt-2 text-2xl leading-[1.08] font-extrabold tracking-tight text-background sm:mt-3 sm:text-4xl lg:text-5xl">
                  {slide.headline}
                </h2>

                <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2.5">
                  {slide.lines.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm leading-snug text-background/85 sm:text-base lg:text-lg"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-primary sm:size-5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Horizontal Sliding 3D Illustrated Frame */}
          <div className="relative order-1 mx-auto w-full max-w-[260px] sm:max-w-[330px] lg:order-2 lg:max-w-[430px]">
            <div className="relative aspect-[4/5] max-h-[36svh] w-full overflow-hidden rounded-[1.5rem] border border-primary/30 bg-black/50 shadow-lift sm:max-h-[42svh] sm:rounded-[2rem] lg:max-h-[64svh]">
              {growthStorySlides.map((slide, idx) => (
                <div
                  key={slide.step}
                  ref={(el) => {
                    mediaSlideRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between text-[11px] font-bold tracking-wider text-white/90 uppercase">
                    <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md">
                      {slide.step} · {slide.label}
                    </span>
                    <span className="text-primary">
                      {idx + 1} / {growthStorySlides.length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Progress Bar + CTA */}
        <div className="relative z-20 px-5 pb-4 sm:px-10 sm:pb-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-background/65 sm:text-sm">
              Scroll to explore all 7 connected stages{" "}
              <span className="text-primary">
                ({growthStorySlides[activeStage]?.step} / 0{growthStorySlides.length})
              </span>
            </p>

            <PillRouterLink
              to="/contact"
              variant="primary"
              className="btn-sheen px-5 py-2 text-xs sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Grow Your Store <ArrowUpRight className="size-4" />
            </PillRouterLink>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-background/15">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-150"
              style={{ transform: "scaleX(0.14)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
