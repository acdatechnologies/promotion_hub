import { ArrowUpRight, Check } from "lucide-react";

import { formatRupees, packages } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { PillRouterLink, SectionHeading } from "./shared";

const previewNames = new Set(["Bronze", "Gold", "Platinum"]);

export function HomePackagesPreview() {
  const featuredPlans = packages.filter((pkg) => previewNames.has(pkg.name));

  return (
    <section className="px-4 py-12 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Monthly Growth Packages"
            align="left"
            sub="Transparent monthly retainers from 8 to 24 videos—with scripting, shooting, editing, and publishing included."
          >
            Simple Plans, <span className="serif-accent">Zero Hidden Fees</span>
          </SectionHeading>
          <PillRouterLink
            to="/packages"
            variant="outline"
            className="shrink-0 self-start px-6 py-3 lg:self-end"
          >
            Compare All 5 Packages <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredPlans.map((pkg) => {
            const isPopular = Boolean(pkg.featured);
            return (
              <li
                key={pkg.name}
                className={cn(
                  "reveal flex flex-col justify-between rounded-[2rem] border p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
                  isPopular
                    ? "border-ink bg-ink text-background"
                    : "border-border bg-card text-foreground",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-extrabold tracking-tight">{pkg.name}</h3>
                    {isPopular ? (
                      <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">
                        Most Popular
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {formatRupees(pkg.price)}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isPopular ? "text-background/70" : "text-muted-foreground",
                      )}
                    >
                      / month
                    </span>
                  </p>

                  <p
                    className={cn(
                      "mt-2 text-sm font-semibold",
                      isPopular ? "text-primary" : "text-amber",
                    )}
                  >
                    {pkg.videosPerMonth} Videos / Month ({pkg.videosPerWeek} / week)
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {pkg.extras.map((extra) => (
                      <li key={extra} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 size-4 shrink-0",
                            isPopular ? "text-primary" : "text-amber",
                          )}
                          aria-hidden="true"
                        />
                        <span className={isPopular ? "text-background/85" : "text-muted-foreground"}>
                          {extra}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <PillRouterLink
                  to="/contact"
                  search={{ package: pkg.name }}
                  variant={isPopular ? "sun" : "ink"}
                  className="btn-sheen mt-8 w-full justify-center px-6 py-3.5 text-sm"
                >
                  Choose {pkg.name} <ArrowUpRight className="size-4" />
                </PillRouterLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
