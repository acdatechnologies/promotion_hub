import { useId, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { Play, Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";

const LOGO_ARROW_PATH =
  "M 8 73 C 28 69 42 58 47 46 L 39 44 C 35 43 35 38 39 37 L 76 29 C 80 28 83 31 83 35 L 84 68 C 84 73 79 74 76 71 L 70 64 C 68 62 65 63 63 66 C 52 80 34 86 12 84 Z";

export function BrandMark({ className }: { className?: string }) {
  const clipId = useId();
  return (
    <span
      className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full shadow-icon", className)}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="size-full">
        <defs>
          <clipPath id={clipId}>
            <circle cx="50" cy="50" r="46.2" />
          </clipPath>
        </defs>
        <circle cx="50" cy="50" r="47" fill="#FCE000" stroke="#D6B200" strokeWidth="1.6" />
        <g clipPath={`url(#${clipId})`}>
          <path d={LOGO_ARROW_PATH} fill="#4D4D4D" transform="translate(2.3, 2.2)" />
          <path d={LOGO_ARROW_PATH} fill="#FFFFFF" />
        </g>
      </svg>
    </span>
  );
}

const pillBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60";

const pillVariants = {
  sun: "bg-primary text-primary-foreground shadow-soft hover:shadow-lift",
  ink: "bg-ink text-background shadow-soft hover:shadow-lift",
  outline: "border border-ink/15 bg-card/70 text-foreground hover:border-ink/40 hover:bg-card",
} as const;

export function pillClass(variant: keyof typeof pillVariants = "sun", className?: string) {
  return cn(pillBase, pillVariants[variant], className);
}

export function PillLink({
  variant = "sun",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof pillVariants }) {
  return <a className={pillClass(variant, className)} {...props} />;
}

export function PillRouterLink({
  variant = "sun",
  className,
  ...props
}: LinkProps & { variant?: keyof typeof pillVariants; className?: string }) {
  return <Link className={pillClass(variant, className)} {...props} />;
}

export function PageHeader({
  eyebrow,
  children,
  sub,
  image,
  imageAlt = "",
  videoSrc,
  videoTitle = "Featured Industry Reel",
}: {
  eyebrow: string;
  children: ReactNode;
  sub?: string;
  image?: string;
  imageAlt?: string;
  videoSrc?: string;
  videoTitle?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnmuted, setIsUnmuted] = useState(false);

  function playHeaderVideo(withSound = false) {
    const vid = videoRef.current;
    if (!vid) return;
    if (withSound) {
      vid.muted = false;
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsUnmuted(true);
        })
        .catch(() => {
          vid.muted = true;
          vid.play().then(() => setIsPlaying(true)).catch(() => {});
        });
      return;
    }
    vid.play().then(() => setIsPlaying(true)).catch(() => {});
  }

  function pauseHeaderVideo() {
    const vid = videoRef.current;
    if (!vid) return;
    vid.pause();
    vid.muted = true;
    setIsPlaying(false);
    setIsUnmuted(false);
  }

  const hasMedia = Boolean(image || videoSrc);

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 px-4 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
      <div className="glow pulse-glow -top-24 right-[-10%] -z-10 size-[28rem] opacity-55 sm:size-[34rem]" aria-hidden="true" />
      <div
        className="spin-slow absolute top-10 right-[6%] -z-10 hidden size-[22rem] rounded-full border border-dashed border-amber/30 lg:block"
        aria-hidden="true"
      >
        <span className="absolute -top-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-primary shadow-icon" />
      </div>

      <div
        className={cn(
          "mx-auto max-w-7xl",
          hasMedia && "grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10",
        )}
      >
        <div className="relative">
          <Sparkle className="sparkle-twinkle absolute -top-4 right-4 size-5 sm:right-auto sm:left-[58%]" />
          <div className="hero-enter" style={{ "--delay": "0ms" } as CSSProperties}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            className="hero-enter mt-5 max-w-4xl text-3xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
            style={{ "--delay": "90ms" } as CSSProperties}
          >
            {children}
          </h1>
          {sub ? (
            <p
              className="hero-enter mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg"
              style={{ "--delay": "180ms" } as CSSProperties}
            >
              {sub}
            </p>
          ) : null}
        </div>

        {videoSrc ? (
          <div
            className="hero-enter relative mx-auto w-full max-w-[560px] lg:max-w-none"
            style={{ "--delay": "160ms" } as CSSProperties}
            onMouseEnter={() => playHeaderVideo(true)}
            onMouseLeave={pauseHeaderVideo}
          >
            <Sparkle className="sparkle-twinkle absolute -top-3 -right-3 z-20 size-5 text-amber" />
            <div className="group relative aspect-video overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-br from-ink via-neutral-900 to-amber-950/40 shadow-lift">
              <video
                ref={videoRef}
                src={videoSrc}
                title={videoTitle}
                loop
                muted={!isUnmuted}
                playsInline
                preload="metadata"
                onClick={() => (isPlaying ? pauseHeaderVideo() : playHeaderVideo(true))}
                className="relative z-10 h-full w-full cursor-pointer object-contain"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isUnmuted) {
                    if (videoRef.current) videoRef.current.muted = true;
                    setIsUnmuted(false);
                  } else {
                    playHeaderVideo(true);
                  }
                }}
                aria-label={isUnmuted ? "Mute video" : "Unmute video"}
                className="absolute top-3 right-3 z-20 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-bold text-white uppercase backdrop-blur-md"
              >
                {isUnmuted ? <Volume2 className="size-3 text-primary" /> : <VolumeX className="size-3" />}
                {isUnmuted ? "Sound" : "Tap Sound"}
              </button>
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => playHeaderVideo(true)}
                  aria-label={`Play ${videoTitle}`}
                  className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/15"
                >
                  <span className="grid size-12 place-items-center rounded-full border border-white/30 bg-black/55 text-primary shadow-lift backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
                  </span>
                </button>
              ) : null}
            </div>
          </div>
        ) : image ? (
          <div
            className="hero-enter relative mx-auto w-40 sm:w-52 lg:w-64"
            style={{ "--delay": "160ms" } as CSSProperties}
          >
            <Sparkle className="sparkle-twinkle absolute -top-2 -right-2 z-10 size-5 text-amber" />
            <img
              src={image}
              alt={imageAlt}
              width={512}
              height={512}
              fetchPriority="high"
              className="float-slow aspect-square w-full mix-blend-multiply"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase",
        className,
      )}
    >
      <span className="h-px w-8 bg-amber" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  children,
  sub,
  align = "center",
}: {
  eyebrow: string;
  children: ReactNode;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "reveal bg-scrim max-w-3xl rounded-3xl px-5 py-5 sm:px-8 sm:py-6",
        align === "center" && "mx-auto text-center",
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {children}
      </h2>
      {sub ? <p className="mt-5 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

/** Four-point sparkle used as a decorative star. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("text-gold", className)} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.100 5.400-12 12-.9-6.600-4.5-10.200-12-12C7.5 10.200 11.100 6.600 12 0z" />
    </svg>
  );
}
