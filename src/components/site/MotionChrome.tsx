import { useEffect, useRef } from "react";
import Lenis from "lenis";

import { ensureGsap, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap-motion";

/**
 * Global smooth-scroll (Lenis + GSAP ScrollTrigger sync), top golden progress rail,
 * and a subtle interactive studio cursor on fine-pointer desktop devices.
 */
export function MotionChrome() {
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ensureGsap()) return;
    const reduced = prefersReducedMotion();

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Top scroll progress hairline
    const progressEl = progressRef.current;
    const progressTrigger = progressEl
      ? ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            progressEl.style.transform = `scaleX(${self.progress})`;
          },
        })
      : null;

    // Interactive studio cursor (desktop fine pointer only)
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cursorEl = cursorRef.current;
    const dotEl = dotRef.current;
    let cleanupCursor: (() => void) | undefined;

    if (isFinePointer && !reduced && cursorEl && dotEl) {
      const xRing = gsap.quickTo(cursorEl, "x", { duration: 0.35, ease: "power3.out" });
      const yRing = gsap.quickTo(cursorEl, "y", { duration: 0.35, ease: "power3.out" });
      const xDot = gsap.quickTo(dotEl, "x", { duration: 0.1, ease: "power2.out" });
      const yDot = gsap.quickTo(dotEl, "y", { duration: 0.1, ease: "power2.out" });

      let visible = false;

      const onMove = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          cursorEl.style.opacity = "1";
          dotEl.style.opacity = "1";
        }
        xRing(e.clientX);
        yRing(e.clientY);
        xDot(e.clientX);
        yDot(e.clientY);

        const target = e.target as HTMLElement | null;
        const interactive = target?.closest("a, button, [role='button'], input, textarea, select");
        cursorEl.dataset["active"] = interactive ? "true" : "false";
      };

      const onLeave = () => {
        visible = false;
        cursorEl.style.opacity = "0";
        dotEl.style.opacity = "0";
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);

      cleanupCursor = () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("mouseleave", onLeave);
      };
    }

    // Refresh ScrollTrigger after fonts & layout settle so pinned sections never overlap
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      cleanupCursor?.();
      progressTrigger?.kill();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      {/* Top golden scroll progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-amber via-primary to-gold"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Subtle studio cursor ring & dot (fine pointer only) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="studio-cursor-ring pointer-events-none fixed top-0 left-0 z-[65] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/35 bg-primary/10 opacity-0 backdrop-blur-[1px] transition-[width,height,border-color,background-color,opacity] duration-200 lg:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[66] hidden size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber opacity-0 transition-opacity duration-200 lg:block"
      />
    </>
  );
}
