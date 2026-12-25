import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa6";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { contact } from "@/lib/site-data";

const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  "Hi Promotion Hub, I'd like to know more about your social media packages.",
)}`;

const sparkles = [
  { top: "-6px", left: "10%", delay: 0 },
  { top: "8%", right: "-8px", delay: 0.08 },
  { bottom: "4%", right: "-6px", delay: 0.14 },
  { bottom: "-6px", left: "18%", delay: 0.05 },
  { top: "18%", left: "-8px", delay: 0.12 },
] as const;

/**
 * Floating WhatsApp CTA that 3D-flips between Promotion Hub's yellow arrow mark
 * and the green WhatsApp icon with a glowing orbital trail and sparkle burst.
 */
export function FloatingWhatsApp() {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const coinRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const auraRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion()) return;
    const root = rootRef.current;
    const coin = coinRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    if (!root || !coin || !ring || !aura) return;

    const ctx = gsap.context(() => {
      const sparkEls = gsap.utils.toArray<HTMLElement>("[data-wa-spark]");

      gsap.set(coin, { rotateY: 0, scale: 1 });
      gsap.set(ring, { opacity: 0, scale: 0.85, rotate: -25 });
      gsap.set(aura, { opacity: 0.35, scale: 0.95 });
      gsap.set(sparkEls, { opacity: 0, scale: 0 });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

      // Hold on Promotion Hub yellow arrow logo
      tl.to(coin, { duration: 2.1 })
        // Spin & morph to WhatsApp with glowing trail + sparkles
        .to(
          ring,
          {
            opacity: 0.95,
            scale: 1.28,
            rotate: 210,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "flipToWa",
        )
        .to(
          aura,
          {
            backgroundColor: "rgba(37, 211, 102, 0.55)",
            opacity: 0.8,
            scale: 1.22,
            duration: 0.75,
            ease: "power2.out",
          },
          "flipToWa",
        )
        .to(
          coin,
          {
            rotateY: 180,
            scale: 1.1,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "flipToWa",
        )
        .to(
          sparkEls,
          {
            opacity: 1,
            scale: 1.15,
            duration: 0.3,
            stagger: 0.05,
            ease: "power2.out",
          },
          "flipToWa+=0.2",
        )
        .to(
          sparkEls,
          {
            opacity: 0,
            scale: 0.3,
            duration: 0.4,
            stagger: 0.04,
            ease: "power2.in",
          },
          "flipToWa+=0.55",
        )
        .to(ring, { opacity: 0, scale: 1.4, duration: 0.35, ease: "power2.out" }, "flipToWa+=0.55")
        .to(coin, { scale: 1, duration: 0.25, ease: "power2.out" }, "flipToWa+=0.75")
        // Hold on green WhatsApp icon with gentle pulse
        .to(aura, { opacity: 0.45, scale: 1.05, duration: 2.5, ease: "sine.inOut" })
        // Spin back to Promotion Hub yellow arrow logo
        .to(
          ring,
          {
            opacity: 0.85,
            scale: 1.24,
            rotate: 390,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "flipToBrand",
        )
        .to(
          aura,
          {
            backgroundColor: "rgba(255, 220, 0, 0.45)",
            opacity: 0.5,
            scale: 1.05,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "flipToBrand",
        )
        .to(
          coin,
          {
            rotateY: 360,
            scale: 1.08,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "flipToBrand",
        )
        .to(
          ring,
          { opacity: 0, scale: 1.38, duration: 0.35, ease: "power2.out" },
          "flipToBrand+=0.55",
        )
        .to(coin, { scale: 1, duration: 0.25, ease: "power2.out" }, "flipToBrand+=0.75")
        .set(coin, { rotateY: 0 })
        .set(ring, { rotate: -25, scale: 0.85 });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <a
      ref={rootRef}
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Promotion Hub on WhatsApp"
      title="Chat with Promotion Hub on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full transition-transform duration-300 [perspective:900px] hover:-translate-y-0.5 hover:scale-108 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden active:scale-95 sm:right-7 sm:bottom-7 sm:size-15"
    >
      {/* Ambient glow aura */}
      <span
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#FFDC00]/40 blur-md"
      />

      {/* Orbital light trail ring during flip */}
      <span
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-transparent border-t-white/95 border-r-[#9EFFB8]/90 opacity-0 shadow-[0_0_14px_rgba(255,255,255,0.75)]"
      />

      {/* Sparkle particles */}
      {sparkles.map((pos, i) => (
        <span
          key={i}
          data-wa-spark=""
          aria-hidden="true"
          style={{
            top: pos.top,
            right: "right" in pos ? pos.right : undefined,
            bottom: "bottom" in pos ? pos.bottom : undefined,
            left: "left" in pos ? pos.left : undefined,
          }}
          className="pointer-events-none absolute size-1.5 rounded-full bg-white opacity-0 shadow-[0_0_8px_#4ade80]"
        />
      ))}

      {/* 3D double-sided coin */}
      <span
        ref={coinRef}
        className="relative block size-full rounded-full shadow-lift [transform-style:preserve-3d]"
      >
        {/* Front: Promotion Hub yellow curved-arrow logo */}
        <span className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full [backface-visibility:hidden]">
          <img
            src="/images/logo.jpg"
            alt=""
            width={120}
            height={120}
            className="size-full rounded-full object-cover"
          />
        </span>

        {/* Back: Green WhatsApp icon */}
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.5)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <FaWhatsapp className="size-8 sm:size-8.5" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
