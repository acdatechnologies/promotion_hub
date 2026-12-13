import { useEffect, type RefObject } from "react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";

/**
 * Renders text split into masked word spans (`data-split-word`) for GSAP clip-reveal animations.
 * Always stays visible (opacity: 1) in SSR and when reduced motion is enabled.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span data-split-word="" className={`inline-block will-change-transform ${wordClassName ?? ""}`}>
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * Renders text split into masked character spans (`data-split-char`) for kinetic headline reveals.
 */
export function SplitChars({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((char, idx) => (
        <span key={`${char}-${idx}`} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span data-split-char="" className="inline-block will-change-transform">
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * Animates a section's heading words (`[data-split-word]`) and staggered cards (`[data-stagger-card]`)
 * using GPU transforms without opacity: 0, ensuring every section stays visible while feeling kinetic.
 */
export function useSectionMotion(
  sectionRef: RefObject<HTMLElement | null>,
  options?: {
    cardFrom?: gsap.TweenVars;
    stagger?: number;
  },
) {
  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-split-word]");
      if (words.length > 0) {
        gsap.from(words, {
          yPercent: 105,
          rotateZ: 2.5,
          duration: 0.75,
          stagger: 0.045,
          ease: "power4.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>("[data-stagger-card]");
      if (cards.length > 0) {
        gsap.from(cards, {
          y: 42,
          scale: 0.94,
          duration: 0.72,
          stagger: options?.stagger ?? 0.08,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,clipPath",
          ...options?.cardFrom,
          scrollTrigger: {
            trigger: cards[0],
            start: "top 88%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);
}
