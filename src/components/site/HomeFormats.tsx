import { ArrowUpRight, Clapperboard, Flame, MessageSquareText, Sparkles, Store, UserCheck, type LucideIcon } from "lucide-react";

import { homeFormats } from "@/lib/site-data";
import { PillRouterLink, SectionHeading } from "./shared";

const formatIcons: LucideIcon[] = [Store, UserCheck, Flame, Clapperboard, MessageSquareText, Sparkles];

export function HomeFormats() {
  return (
    <section className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Content Formats"
            align="left"
            sub="Practical reel and video styles designed to build local trust, showcase products, and drive WhatsApp messages."
          >
            What We <span className="serif-accent">Film &amp; Publish</span>
          </SectionHeading>
          <PillRouterLink to="/industries" variant="outline" className="shrink-0 self-start px-6 py-3 lg:self-end">
            Explore 16+ Industries <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeFormats.map((item, idx) => {
            const Icon = formatIcons[idx % formatIcons.length] ?? Store;
            return (
              <li
                key={item.title}
                className="reveal group rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
              >
                <span className="icon-tile size-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
