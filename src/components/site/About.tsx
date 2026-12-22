import { useRef } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";

import { aboutContent } from "@/lib/site-data";
import { SplitWords, useSectionMotion } from "./MotionPrimitives";
import { SectionHeading } from "./shared";

// Hue drives a soft tint for each platform's icon only.
const platforms: { name: string; icon: IconType; hue: number }[] = [
  { name: "Instagram", icon: FaInstagram, hue: 10 },
  { name: "Facebook", icon: FaFacebookF, hue: 255 },
  { name: "YouTube", icon: FaYoutube, hue: 27 },
  { name: "WhatsApp", icon: FaWhatsapp, hue: 150 },
  { name: "LinkedIn", icon: FaLinkedinIn, hue: 240 },
  { name: "X", icon: FaXTwitter, hue: 90 },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionMotion(sectionRef, {
    stagger: 0.08,
    cardFrom: {
      y: 28,
      scale: 0.96,
    },
  });

  return (
    <section ref={sectionRef} id="about" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* About Us */}
        <div className="reveal relative overflow-hidden rounded-[2.5rem] border border-border bg-card px-6 py-12 shadow-soft sm:px-12 lg:px-16 lg:py-16">
          <div className="glow -right-24 -bottom-32 size-[26rem] opacity-50" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <SectionHeading eyebrow={aboutContent.eyebrow} align="left">
                <SplitWords text="Making Businesses Discoverable" />{" "}
                <span className="serif-accent">
                  <SplitWords text="Through Content." />
                </span>
              </SectionHeading>
              <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                {aboutContent.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-8 flex flex-wrap gap-3">
                {platforms.map(({ name, icon: Icon, hue }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-background/60 px-4 py-2 text-sm font-medium transition-colors hover:border-ink/40"
                  >
                    <Icon
                      className="size-4"
                      style={{ color: name === "X" ? "var(--ink)" : `oklch(0.58 0.17 ${hue})` }}
                      aria-hidden="true"
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <img
              src="/images/promo-3d-megaphone.jpg"
              alt="3D golden megaphone representing brand amplification"
              width={720}
              height={720}
              loading="lazy"
              className="float-slow mx-auto aspect-square w-56 mix-blend-multiply sm:w-72 lg:w-full"
            />
          </div>
        </div>

        {/* Our Story & Our Philosophy */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div
            data-stagger-card=""
            className="reveal group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:scale-[0.985] active:border-gold sm:p-10"
          >
            <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            <p className="relative text-xs font-bold tracking-[0.22em] text-amber uppercase">
              {aboutContent.story.eyebrow}
            </p>
            <h3 className="relative mt-3 text-2xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5 sm:text-3xl">
              {aboutContent.story.headline}
            </h3>
            <div className="relative mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {aboutContent.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <span
              className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
              aria-hidden="true"
            />
          </div>

          <div
            data-stagger-card=""
            className="reveal group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:scale-[0.985] active:border-gold sm:p-10"
          >
            <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            <p className="relative text-xs font-bold tracking-[0.22em] text-amber uppercase">
              {aboutContent.philosophy.eyebrow}
            </p>
            <h3 className="relative mt-3 text-2xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5 sm:text-3xl">
              {aboutContent.philosophy.headline}
            </h3>
            <ul className="relative mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {aboutContent.philosophy.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 transition-transform duration-300 group-hover:translate-x-0.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <span
              className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid gap-6 md:grid-cols-2">
          <div
            data-stagger-card=""
            className="reveal group relative overflow-hidden rounded-[2rem] border border-gold/50 bg-gradient-to-br from-sun-soft/60 to-card p-8 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:scale-[0.985] sm:p-10"
          >
            <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            <p className="relative text-xs font-bold tracking-[0.22em] text-amber uppercase">Our Vision</p>
            <p className="relative mt-4 text-lg leading-relaxed font-semibold text-foreground transition-transform duration-300 group-hover:translate-x-0.5">
              {aboutContent.vision}
            </p>
            <span
              className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
              aria-hidden="true"
            />
          </div>
          <div
            data-stagger-card=""
            className="reveal group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift active:scale-[0.985] active:border-gold sm:p-10"
          >
            <div className="card-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            <p className="relative text-xs font-bold tracking-[0.22em] text-amber uppercase">Our Mission</p>
            <div className="relative mt-4 space-y-3 text-base leading-relaxed text-foreground/85">
              {aboutContent.mission.map((m) => (
                <p key={m}>{m}</p>
              ))}
            </div>
            <span
              className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Part of VND Media Group */}
        <div
          data-stagger-card=""
          className="reveal group relative overflow-hidden rounded-[2rem] border border-ink/15 bg-ink p-8 text-background shadow-lift transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/60 active:scale-[0.99] sm:p-12"
        >
          <div className="glow -top-24 -right-24 size-72 opacity-25 transition-opacity duration-500 group-hover:opacity-45" aria-hidden="true" />
          <p className="relative text-xs font-bold tracking-[0.22em] text-primary uppercase">
            {aboutContent.group.eyebrow}
          </p>
          <h3 className="relative mt-3 text-2xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5 sm:text-3xl">
            {aboutContent.group.tagline}
          </h3>
          <div className="relative mt-5 grid gap-4 text-sm leading-relaxed text-background/80 sm:grid-cols-2 sm:text-base">
            {aboutContent.group.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <span
            className="bg-gradient-sun absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 ease-out group-hover:w-full group-active:w-full"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
