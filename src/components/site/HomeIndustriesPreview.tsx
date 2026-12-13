import { ArrowUpRight } from "lucide-react";

import { featuredIndustries } from "@/lib/site-data";
import { PillRouterLink, SectionHeading } from "./shared";

export function HomeIndustriesPreview() {
  return (
    <section className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Industries We Serve"
            align="left"
            sub="Tailored reel hooks and visual storytelling across 16+ local and growing business verticals."
          >
            Built for <span className="serif-accent">Every Local Niche</span>
          </SectionHeading>
          <PillRouterLink
            to="/industries"
            variant="outline"
            className="shrink-0 self-start px-6 py-3 lg:self-end"
          >
            View All 16+ Industries <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredIndustries.map((item) => (
            <li
              key={item.name}
              className="reveal rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
            >
              <p className="text-base font-extrabold tracking-tight text-foreground">{item.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.hook}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
