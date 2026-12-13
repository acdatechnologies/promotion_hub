import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";

import { homeStats } from "@/lib/site-data";

const platforms: { name: string; icon: IconType; hue: number }[] = [
  { name: "Instagram", icon: FaInstagram, hue: 10 },
  { name: "Facebook", icon: FaFacebookF, hue: 255 },
  { name: "YouTube", icon: FaYoutube, hue: 27 },
  { name: "WhatsApp", icon: FaWhatsapp, hue: 150 },
  { name: "LinkedIn", icon: FaLinkedinIn, hue: 240 },
  { name: "X", icon: FaXTwitter, hue: 90 },
];

export function HomeProofStrip() {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="reveal mx-auto max-w-7xl rounded-[2.25rem] border border-border bg-card px-6 py-8 shadow-soft sm:px-10 sm:py-10">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {homeStats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="serif-accent text-4xl leading-none text-foreground sm:text-5xl">{stat.value}</dt>
              <dd className="mt-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
          <p className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            Channels We Manage
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {platforms.map(({ name, icon: Icon, hue }) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-background/70 px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
              >
                <Icon
                  className="size-3.5 sm:size-4"
                  style={{ color: name === "X" ? "var(--ink)" : `oklch(0.58 0.17 ${hue})` }}
                  aria-hidden="true"
                />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
