import { useState, type CSSProperties } from "react";
import {
  Armchair,
  ArrowUpRight,
  Briefcase,
  Building2,
  Car,
  Dumbbell,
  Factory,
  Gem,
  GraduationCap,
  HeartPulse,
  PartyPopper,
  Plane,
  Shirt,
  ShoppingCart,
  Smartphone,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { PillRouterLink, SectionHeading } from "./shared";

type Category = "All" | "Lifestyle & Care" | "Retail & Luxury" | "Business & B2B";

const categories: Category[] = ["All", "Lifestyle & Care", "Retail & Luxury", "Business & B2B"];

const industries: {
  name: string;
  angle: string;
  category: Exclude<Category, "All">;
  icon: LucideIcon;
  hue: number;
}[] = [
  { name: "Healthcare & Wellness", angle: "Doctor explainers & clinic trust", category: "Lifestyle & Care", icon: HeartPulse, hue: 20 },
  { name: "Real Estate & Construction", angle: "Site walkthroughs & project launches", category: "Business & B2B", icon: Building2, hue: 60 },
  { name: "Automobile", angle: "Showroom reveals & test-drive reels", category: "Retail & Luxury", icon: Car, hue: 35 },
  { name: "Furniture & Home Living", angle: "Space makeovers & craft stories", category: "Retail & Luxury", icon: Armchair, hue: 75 },
  { name: "Fashion & Textiles", angle: "Lookbooks, draping & styling reels", category: "Retail & Luxury", icon: Shirt, hue: 5 },
  { name: "Jewellery & Accessories", angle: "Macro sparkle & bridal showcases", category: "Retail & Luxury", icon: Gem, hue: 90 },
  { name: "Retail & Supermarkets", angle: "Weekly offers & aisle spotlights", category: "Retail & Luxury", icon: ShoppingCart, hue: 145 },
  { name: "Electronics & Mobile", angle: "Hands-on unboxings & spec comparisons", category: "Retail & Luxury", icon: Smartphone, hue: 190 },
  { name: "Education & Training", angle: "Campus tours & student success stories", category: "Lifestyle & Care", icon: GraduationCap, hue: 125 },
  { name: "Personal Branding", angle: "Founder voice & authority series", category: "Business & B2B", icon: UserRound, hue: 50 },
  { name: "Fitness & Sports", angle: "Transformations, drills & coach tips", category: "Lifestyle & Care", icon: Dumbbell, hue: 30 },
  { name: "Beauty & Personal Care", angle: "Before-and-after & routine reels", category: "Lifestyle & Care", icon: Sparkles, hue: 15 },
  { name: "Professional Services", angle: "Client FAQs & credibility clips", category: "Business & B2B", icon: Briefcase, hue: 170 },
  { name: "Travel & Hospitality", angle: "Staycations, dining & destination reels", category: "Lifestyle & Care", icon: Plane, hue: 205 },
  { name: "Events & Entertainment", angle: "Teasers, crowd energy & aftermovies", category: "Lifestyle & Care", icon: PartyPopper, hue: 40 },
  { name: "Manufacturing & B2B", angle: "Factory floor & process storytelling", category: "Business & B2B", icon: Factory, hue: 110 },
];

export function Industries() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const visible =
    activeCategory === "All"
      ? industries
      : industries.filter((item) => item.category === activeCategory);

  return (
    <section id="industries" className="relative scroll-mt-20 overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:py-28">
      <div className="glow pulse-glow top-1/3 left-1/2 -z-10 size-[44rem] -translate-x-1/2 opacity-35" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Industries We Cover"
          sub="Tailored scripts, shoot styles and visual hooks crafted for your market."
        >
          Every Industry Has a Story. <span className="serif-accent">Let's Tell Yours.</span>
        </SectionHeading>

        {/* Category Filter Pill Bar */}
        <div className="reveal mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter industries by category"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-border bg-card/85 p-1.5 shadow-soft backdrop-blur-md"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-300 sm:px-5 sm:py-2 sm:text-sm",
                    isActive
                      ? "bg-ink text-background shadow-soft"
                      : "text-muted-foreground hover:bg-sun-soft/60 hover:text-foreground",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Premium Bento Cards (flex-wrap justify-center so partial last rows stay centered) */}
        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {visible.map(({ name, angle, icon: Icon, hue }, idx) => (
            <li
              key={name}
              style={{ "--hue": hue } as CSSProperties}
              className="reveal card-sheen group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-500 ease-out hover:-translate-y-2 hover:border-gold hover:shadow-lift sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]"
            >
              {/* Per-card tinted radial aura on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 size-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `oklch(0.88 0.12 ${hue} / 0.45)` }}
              />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <span
                  className="why-float industry-icon size-12 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  style={{ "--delay": `${(idx % 6) * 180}ms` } as CSSProperties}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="serif-accent text-2xl leading-none text-ink/55 transition-colors duration-300 group-hover:text-ink">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    className="size-4 -translate-x-1 translate-y-1 text-amber opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-6">
                <h3 className="text-base font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-ink">
                  {name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {angle}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Dark Editorial Callout Strip */}
        <div className="reveal mt-10 flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-ink px-7 py-6 text-background shadow-lift sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Custom Content Playbook
            </p>
            <p className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl">
              Don't see your exact niche? <span className="serif-accent text-primary">We script custom concepts</span> for every local brand.
            </p>
          </div>
          <PillRouterLink to="/contact" className="btn-sheen shrink-0 px-6 py-3">
            Pitch Your Niche <ArrowUpRight className="size-4" />
          </PillRouterLink>
        </div>
      </div>
    </section>
  );
}
