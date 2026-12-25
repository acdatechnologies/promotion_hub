import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Play, Pause, Volume2, VolumeX } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { workReels } from "@/lib/site-data";
import { Eyebrow, PillRouterLink } from "./shared";

const featuredReel = workReels[0];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnmuted, setIsUnmuted] = useState(false);

  function togglePlay() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = !isUnmuted;
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          vid.muted = true;
          setIsUnmuted(false);
          vid.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = isUnmuted;
    vid.muted = nextMuted;
    setIsUnmuted(!nextMuted);
    if (vid.paused && !nextMuted) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-hero-parallax='slow']", {
        yPercent: 18,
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
          y: -32,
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
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative isolate overflow-hidden">
      <div
        data-hero-parallax="slow"
        className="glow -top-32 right-[-10%] -z-10 size-[34rem] opacity-40"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pt-16 lg:pb-20">
        <div data-hero-copy="" className="relative will-change-transform">
          <div className="hero-enter" style={{ "--delay": "0ms" } as CSSProperties}>
            <Eyebrow>Your Neighborhood Social Media Partner</Eyebrow>
          </div>
          <h1
            className="hero-enter mt-6 text-[2.35rem] leading-[1.04] font-extrabold tracking-tight sm:text-6xl xl:text-[4.5rem]"
            style={{ "--delay": "90ms" } as CSSProperties}
          >
            Your Business{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Deserves</span>
              <span
                className="highlight-sweep absolute inset-x-0 bottom-[0.1em] -z-0 h-[0.28em] rounded-sm bg-primary"
                aria-hidden="true"
              />
            </span>
            <br />
            To Be the Next Big Thing.
          </h1>
          <p
            className="hero-enter mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            We help businesses grow their digital presence through creative video production,
            content planning, and consistent social media management.
          </p>
          <div
            className="hero-enter mt-8 flex flex-wrap gap-3"
            style={{ "--delay": "270ms" } as CSSProperties}
          >
            <PillRouterLink to="/services" className="btn-sheen px-7 py-3.5 text-base">
              Explore Our Services <ArrowRight className="size-4" />
            </PillRouterLink>
            <PillRouterLink to="/contact" variant="ink" className="btn-sheen px-7 py-3.5 text-base">
              Get Started <ArrowUpRight className="size-4" />
            </PillRouterLink>
          </div>

          <div
            className="hero-enter mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/80 pt-6 text-sm font-medium text-muted-foreground"
            style={{ "--delay": "360ms" } as CSSProperties}
          >
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <MapPin className="size-4 text-amber" aria-hidden="true" />
              Anna Nagar, Palani
            </span>
            <span>Batch-shot at your store</span>
            <span>Tamil &amp; English scripts</span>
          </div>
        </div>

        {/* Real Production Reel & Studio Showcase */}
        <div
          ref={showcaseRef}
          className="hero-enter relative mx-auto w-full max-w-[340px] will-change-transform sm:max-w-[380px] lg:ml-auto"
          style={{ "--delay": "160ms" } as CSSProperties}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-ink p-2.5 shadow-lift">
            <div className="group relative aspect-[9/15] overflow-hidden rounded-[1.5rem] bg-ink">
              <video
                ref={videoRef}
                src={featuredReel.videoSrc}
                poster="/images/about-team.jpg"
                title={featuredReel.title}
                loop
                muted={!isUnmuted}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                className="h-full w-full cursor-pointer object-cover"
              />

              {/* Subtle bottom gradient for caption readability */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                aria-hidden="true"
              />

              {/* Top controls */}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                  {featuredReel.category}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                  aria-label={isUnmuted ? "Mute reel" : "Unmute reel"}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/75"
                >
                  {isUnmuted ? <Volume2 className="size-3.5 text-primary" /> : <VolumeX className="size-3.5" />}
                  {isUnmuted ? "On" : "Sound"}
                </button>
              </div>

              {/* Center Play/Pause button */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause reel" : `Play ${featuredReel.title}`}
                className={`absolute inset-0 flex cursor-pointer items-center justify-center transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <span className="grid size-14 place-items-center rounded-full border border-white/30 bg-black/55 text-primary shadow-lift backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  {isPlaying ? (
                    <Pause className="size-5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
                  )}
                </span>
              </button>

              {/* Bottom caption */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 text-white">
                <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                  {featuredReel.handle} · Palani
                </p>
                <p className="mt-0.5 text-sm font-bold leading-snug">{featuredReel.title}</p>
              </div>
            </div>
          </div>

          {/* Grounded production note below frame */}
          <div className="mt-3 flex items-center justify-between px-2 text-xs text-muted-foreground">
            <span>Shot &amp; edited in-house</span>
            <span className="font-semibold text-foreground">VND Media Group</span>
          </div>
        </div>
      </div>
    </section>
  );
}
