import { lazy, Suspense, useEffect, useRef, useState } from "react";

const LazyMeeting3DScene = lazy(() =>
  import("./Meeting3DScene").then((mod) => ({ default: mod.Meeting3DScene })),
);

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

export function GlobalMeetingBackground() {
  const progressRef = useRef(0);
  const [mounted, setMounted] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWebglReady(hasWebGLSupport());

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const checkCompact = () => setIsCompact(window.innerWidth < 1024);
    checkCompact();

    const updateScrollProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      // Reach full story progress by ~72% of page scroll so characters animate earlier
      const effectiveMax = Math.max(1, maxScroll * 0.72);
      progressRef.current = Math.min(1, Math.max(0, window.scrollY / effectiveMax));
    };

    updateScrollProgress();

    // Pause background WebGL rendering while a foreground 3D section is in view
    let observer: IntersectionObserver | undefined;
    const foreground3DSection = document.querySelector("[data-scroll-3d-section]");
    if (foreground3DSection && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const isVisible = entries.some((entry) => entry.isIntersecting);
          setPaused(isVisible);
        },
        { threshold: 0.05 },
      );
      observer.observe(foreground3DSection);
    }

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);
    window.addEventListener("resize", checkCompact);
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    return () => {
      observer?.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", checkCompact);
      window.removeEventListener("scroll", updateScrollProgress);
    };
  }, []);

  if (!mounted || !webglReady) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="h-full w-full opacity-60 sm:opacity-65">
        <Suspense fallback={null}>
          <LazyMeeting3DScene
            progressRef={progressRef}
            isCompact={isCompact}
            reducedMotion={reducedMotion}
            backgroundMode="ivory"
            paused={paused}
          />
        </Suspense>
      </div>
      {/* Soft warm ivory veil so foreground dark ink text always keeps high contrast */}
      <div className="absolute inset-0 bg-background/35" />
    </div>
  );
}
