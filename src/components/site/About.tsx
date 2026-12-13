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
    <section ref={sectionRef} id="about" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-border bg-card px-6 py-14 shadow-soft sm:px-12 lg:px-20 lg:py-20">
        <div className="glow -right-24 -bottom-32 size-[26rem] opacity-50" aria-hidden="true" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <SectionHeading eyebrow={aboutContent.eyebrow} align="left">
              <SplitWords text="Your Brand Deserves" />{" "}
              <span className="serif-accent">
                <SplitWords text="More Attention." />
              </span>
            </SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">
              {aboutContent.lead}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {aboutContent.detail}
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {aboutContent.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  data-stagger-card=""
                  className="rounded-2xl border border-border bg-background/70 p-4 transition-colors duration-300 hover:border-amber/50 hover:bg-sun-soft/35"
                >
                  <dt className="text-sm font-bold tracking-tight text-foreground">{pillar.label}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{pillar.description}</dd>
                </div>
              ))}
            </dl>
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
    </section>
  );
}
