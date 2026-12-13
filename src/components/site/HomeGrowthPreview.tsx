import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Star } from "lucide-react";

import { formatRupees, packages } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { PillRouterLink, SectionHeading, pillClass } from "./shared";

const featuredTiers = packages.filter((p) => ["Bronze", "Gold", "Platinum"].includes(p.name));

export function HomeGrowthPreview() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Monthly Plans"
          sub="Transparent pricing with zero hidden production fees—start with 8 videos/month or scale up to 24."
        >
          Simple, Predictable <span className="serif-accent">Growth Packages</span>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {featuredTiers.map((pkg) => (
            <li
              key={pkg.name}
              className={cn(
                "reveal relative flex flex-col justify-between rounded-[2rem] border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-lift",
                pkg.featured
                  ? "border-gold bg-gradient-to-b from-sun-soft to-card shadow-lift ring-2 ring-primary/50"
                  : "border-border bg-card shadow-soft",
              )}
            >
              {pkg.featured ? (
                <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-background">
                  <Star className="size-3 fill-primary text-primary" aria-hidden="true" /> Most Popular
                </span>
              ) : null}

              <div>
                <p className="text-xs font-bold tracking-[0.22em] text-amber uppercase">{pkg.name}</p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight">{formatRupees(pkg.price)}</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground/80">
                  {pkg.videosPerMonth} videos/month · {pkg.videosPerWeek} videos/week
                </p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {pkg.extras.map((extra) => (
                    <li key={extra} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{extra}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                search={{ package: pkg.name }}
                className={pillClass(pkg.featured ? "ink" : "outline", "btn-sheen mt-7 w-full")}
              >
                Choose {pkg.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 flex justify-center">
          <PillRouterLink to="/packages" className="btn-sheen px-7 py-3.5">
            Compare All 5 Packages <ArrowRight className="size-4" />
          </PillRouterLink>
        </div>
      </div>
    </section>
  );
}
