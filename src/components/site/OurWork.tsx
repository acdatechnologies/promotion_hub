import { useRef, useState } from "react";
import { ArrowUpRight, Play, Volume2, VolumeX } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

import { workReels } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { PillRouterLink, SectionHeading } from "./shared";

type ReelItem = (typeof workReels)[number];

function ReelVideoCard({
  reel,
  unmutedId,
  onToggleSound,
}: {
  reel: ReelItem;
  unmutedId: string | null;
  onToggleSound: (id: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isUnmuted = unmutedId === reel.id;

  function playVideo() {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().then(() => setIsPlaying(true)).catch(() => {});
  }

  function pauseVideo() {
    const vid = videoRef.current;
    if (!vid || isUnmuted) return;
    vid.pause();
    setIsPlaying(false);
  }

  function handleCardTap() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else if (!isUnmuted) {
      onToggleSound(reel.id);
    } else {
      vid.pause();
      setIsPlaying(false);
      onToggleSound(reel.id);
    }
  }

  return (
    <li
      data-stagger-card=""
      onMouseEnter={playVideo}
      onMouseLeave={pauseVideo}
      className="reveal group relative mx-auto flex w-full max-w-[360px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-ink text-white shadow-lift transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/70 sm:max-w-none"
    >
      {/* 9:16 Native Video Viewport */}
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={reel.videoSrc}
          loop
          muted={!isUnmuted}
          playsInline
          preload="metadata"
          onClick={handleCardTap}
          className="h-full w-full cursor-pointer object-cover"
        />

        {/* Top Bar: IG Handle + Tap for Sound */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-b from-black/75 via-black/30 to-transparent p-3.5 sm:p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            <FaInstagram className="size-3.5 text-primary" aria-hidden="true" />
            {reel.handle}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound(reel.id);
              playVideo();
            }}
            className={`pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md transition-all ${
              isUnmuted
                ? "border-primary bg-primary text-ink"
                : "border-white/20 bg-black/55 text-white/90 hover:border-primary/60"
            }`}
            aria-label={isUnmuted ? "Mute video" : "Unmute video"}
          >
            {isUnmuted ? (
              <>
                <Volume2 className="size-3.5" aria-hidden="true" /> Sound On
              </>
            ) : (
              <>
                <VolumeX className="size-3.5" aria-hidden="true" /> Tap For Sound
              </>
            )}
          </button>
        </div>

        {/* Center Play Indicator when paused */}
        {!isPlaying ? (
          <button
            type="button"
            onClick={handleCardTap}
            aria-label={`Play ${reel.title}`}
            className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/15 transition-opacity"
          >
            <span className="grid size-14 place-items-center rounded-full border border-white/30 bg-black/55 text-primary shadow-lift backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
            </span>
          </button>
        ) : null}

        {/* Bottom Editorial Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pt-16 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {reel.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="mt-2.5 text-base font-extrabold tracking-tight text-white uppercase sm:text-lg">
            {reel.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75">
            {reel.description}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px]">
            <span className="font-medium text-white/60">{reel.category}</span>
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-1 font-semibold text-primary transition-colors hover:text-white"
            >
              Watch on IG <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}

export function OurWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [unmutedId, setUnmutedId] = useState<string | null>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 36,
      scale: 0.96,
    },
  });

  function handleToggleSound(id: string) {
    setUnmutedId((prev) => (prev === id ? null : id));
  }

  return (
    <section ref={sectionRef} id="our-work" className="scroll-mt-20 px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Work"
            align="left"
            sub="Real Reels scripted, filmed, and edited by Promotion Hub. Hover to play on desktop or tap on mobile."
          >
            <SplitWords text="Reels That Turn Views" />{" "}
            <span className="serif-accent">
              <SplitWords text="Into Enquiries" />
            </span>
          </SectionHeading>

          <PillRouterLink to="/contact" variant="ink" className="btn-sheen shrink-0 self-start px-6 py-3 lg:self-end">
            Shoot Reels Like These <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {workReels.map((reel) => (
            <ReelVideoCard
              key={reel.id}
              reel={reel}
              unmutedId={unmutedId}
              onToggleSound={handleToggleSound}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
