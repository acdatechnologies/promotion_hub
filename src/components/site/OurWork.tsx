import { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

import { workReels } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { PillRouterLink, SectionHeading } from "./shared";

export function OurWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 36,
      scale: 0.96,
    },
  });

  return (
    <section ref={sectionRef} id="our-work" className="scroll-mt-20 px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Work"
            align="left"
            sub="Real Instagram Reels scripted, filmed, and edited by Promotion Hub. Hover or tap any reel to preview and play."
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
          {workReels.map((reel, idx) => {
            const isActive = activeId === reel.id;
            return (
              <li
                key={reel.id}
                data-stagger-card=""
                onMouseEnter={() => setActiveId(reel.id)}
                onMouseLeave={() => setActiveId((prev) => (prev === reel.id ? null : prev))}
                className="reveal card-sheen group relative mx-auto flex w-full max-w-[360px] flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-3.5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-lift sm:max-w-none sm:p-4"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-ink/5">
                  <iframe
                    src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                    title={reel.title}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />

                  <span
                    className={`pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur-md transition-opacity duration-300 ${
                      isActive
                        ? "bg-primary text-ink opacity-100"
                        : "bg-ink/75 text-background opacity-90 group-hover:bg-primary group-hover:text-ink"
                    }`}
                  >
                    <Play className="size-3 fill-current" aria-hidden="true" />
                    Reel {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-3 px-1.5 pb-1">
                  <span className="text-sm font-bold tracking-tight text-foreground">
                    {reel.title}
                  </span>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber transition-colors hover:text-foreground"
                  >
                    Instagram <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
