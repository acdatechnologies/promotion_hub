import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

import { PillRouterLink } from "./shared";

const LazyMeeting3DScene = lazy(() =>
  import("./Meeting3DScene").then((mod) => ({ default: mod.Meeting3DScene })),
);

const meetingScenes = [
  {
    step: "01",
    badge: "Scene 01 · The Creative Director",
    title: "Vision.",
    accent: "Leadership",
    subtitle: "Seated at the VND MEDIA Studio Table",
    description:
      "Every brand campaign starts with clear creative direction—aligning your business goals before a single frame is filmed.",
  },
  {
    step: "02",
    badge: "Scene 02 · VND MEDIA Team Arrives",
    title: "Teamwork.",
    accent: "Execution",
    subtitle: "Five Specialists. One Unified Pipeline.",
    description:
      "Our five VND MEDIA specialists walk in, greet, shake hands, and collaborate on scripts, shoots, edits, and publishing.",
  },
  {
    step: "03",
    badge: "Scene 03 · Business Clients Arrive",
    title: "Partnership.",
    accent: "Trust",
    subtitle: "Meeting Businesses Ready to Scale",
    description:
      "Business owners arrive looking for a reliable creative partner—connecting with our team through warm greetings and handshakes.",
  },
  {
    step: "04",
    badge: "Scene 04 · Business Collaboration",
    title: "Success.",
    accent: "Growth",
    subtitle: "Ideas Turned Into Measurable Results",
    description:
      "Director, VND MEDIA team, and clients come together—building trust, creative momentum, and consistent local growth.",
  },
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

export function MeetingStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [mounted, setMounted] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeScene, setActiveScene] = useState(0);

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
    if (!mounted || reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
      const dots = dotRefs.current.filter(Boolean) as HTMLDivElement[];

      stages.forEach((el, idx) => {
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 36,
          scale: idx === 0 ? 1 : 0.96,
          pointerEvents: idx === 0 ? "auto" : "none",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isCompact ? "+=260%" : "+=340%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
            }

            const idx = Math.min(meetingScenes.length - 1, Math.floor(p * meetingScenes.length));
            setActiveScene((prev) => (prev !== idx ? idx : prev));

            dots.forEach((dot, dIdx) => {
              dot.dataset["active"] = dIdx === idx ? "true" : "false";
            });
          },
        },
      });

      for (let i = 0; i < stages.length - 1; i++) {
        const current = stages[i];
        const next = stages[i + 1];
        if (!current || !next) continue;

        tl.to(
          current,
          {
            opacity: 0,
            y: -32,
            scale: 0.96,
            pointerEvents: "none",
            duration: 0.45,
            ease: "power2.inOut",
          },
          i + 0.55,
        ).fromTo(
          next,
          { opacity: 0, y: 36, scale: 0.96, pointerEvents: "none" },
          { opacity: 1, y: 0, scale: 1, pointerEvents: "auto", duration: 0.45, ease: "power2.out" },
          i + 0.72,
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [mounted, reducedMotion, isCompact]);

  if (reducedMotion) {
    return (
      <section aria-label="VND MEDIA studio collaboration story" className="px-4 py-14 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink p-8 text-background shadow-lift sm:p-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              VND MEDIA Studio Story
            </p>
            <h2 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              Where Strategy, Team &amp; <span className="serif-accent text-primary">Clients Meet</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {meetingScenes.map((scene) => (
              <div
                key={scene.step}
                className="rounded-3xl border border-background/12 bg-background/5 p-6 backdrop-blur-sm"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  {scene.badge}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                  {scene.title} <span className="serif-accent text-primary">{scene.accent}</span>
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary/90">{scene.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-background/75">{scene.description}</p>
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
      aria-label="3D VND MEDIA Business Collaboration Story"
      className="relative h-[100svh] w-full overflow-hidden px-3 py-3 sm:px-6 sm:py-5"
    >
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/15 bg-ink text-background shadow-lift sm:rounded-[2.5rem]">
        {/* Real-time WebGL 3D Business Meeting Canvas */}
        <div className="absolute inset-0 z-0">
          {mounted && webglReady ? (
            <Suspense
              fallback={
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(252, 224, 0, 0.14), transparent 60%)",
                  }}
                />
              }
            >
              <LazyMeeting3DScene
                progressRef={progressRef}
                isCompact={isCompact}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          ) : null}

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-ink/95 via-ink/55 to-transparent sm:h-40"
            aria-hidden="true"
          />
        </div>

        {/* Top Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-ink/65 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur-md">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            VND MEDIA · Studio Story
          </div>

          <div className="hidden items-center gap-2 sm:flex" aria-hidden="true">
            {meetingScenes.map((s, idx) => (
              <div
                key={s.step}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                data-active={idx === activeScene ? "true" : "false"}
                className="flex items-center gap-2 rounded-full border border-background/15 bg-ink/55 px-3 py-1 text-xs font-semibold text-background/60 backdrop-blur-md transition-all duration-300 data-[active=true]:border-primary/60 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
              >
                <span>{s.step}</span>
                <span>{s.title.replace(".", "")}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Synchronized Scene Captions */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 pb-3 sm:my-auto sm:px-10 sm:pb-0">
          <div className="relative min-h-[12rem] max-w-xl sm:min-h-[17rem]">
            {meetingScenes.map((scene, i) => (
              <div
                key={scene.step}
                ref={(el) => {
                  stageRefs.current[i] = el;
                }}
                className="absolute inset-0 flex flex-col justify-end sm:justify-center"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <p className="text-[11px] font-bold tracking-[0.22em] text-primary uppercase sm:text-sm">
                  {scene.badge}
                </p>
                <h2 className="mt-2 text-3xl leading-[1.02] font-extrabold tracking-tight text-background sm:mt-3 sm:text-6xl lg:text-7xl">
                  {scene.title}{" "}
                  <span className="serif-accent text-primary">{scene.accent}</span>
                </h2>
                <p className="mt-2 text-sm font-semibold text-background/90 sm:mt-3 sm:text-lg">
                  {scene.subtitle}
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-background/75 sm:mt-3 sm:text-base">
                  {scene.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Scrub Bar + CTA */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 pb-5 sm:px-10 sm:pb-8">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold tracking-widest text-background/65 uppercase">
              {String(activeScene + 1).padStart(2, "0")} / 04
            </span>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-background/15 sm:w-48">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-amber via-primary to-sun-soft"
                style={{ transform: "scaleX(0.03)" }}
              />
            </div>
            <span className="hidden items-center gap-1.5 text-xs font-medium text-background/60 md:inline-flex">
              <ArrowDown className="size-3.5 text-primary" aria-hidden="true" />
              Scroll to meet the team
            </span>
          </div>

          <PillRouterLink
            to="/contact"
            variant="sun"
            className="btn-sheen px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm"
          >
            Book a Studio Meeting <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>
      </div>
    </section>
  );
}
