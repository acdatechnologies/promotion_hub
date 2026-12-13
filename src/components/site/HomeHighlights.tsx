import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { homeHighlights } from "@/lib/site-data";
import { SectionHeading } from "./shared";

export function HomeHighlights() {
  return (
    <section className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Explore Promotion Hub"
          sub="Every part of your monthly social media engine—organized, transparent, and built for local growth."
        >
          Everything You Need, <span className="serif-accent">Under One Roof</span>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeHighlights.map((item) => (
            <li key={item.to} className="reveal">
              <Link
                to={item.to}
                className="card-sheen group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-lift"
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-amber uppercase">{item.eyebrow}</p>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-amber">
                  {item.cta}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
