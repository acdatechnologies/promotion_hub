import { ArrowRight, CheckCircle2 } from "lucide-react";

import { homeChallenges } from "@/lib/site-data";
import { PillRouterLink, SectionHeading } from "./shared";

export function HomeChallenges() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Sound Familiar?"
          sub="Local business owners don't need vanity views—you need steady enquiries without losing hours every week."
        >
          Why Growing Brands Switch to <span className="serif-accent">Promotion Hub</span>
        </SectionHeading>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {homeChallenges.map((item) => (
            <li
              key={item.solutionTitle}
              className="reveal flex flex-col justify-between rounded-[2rem] border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift sm:p-8"
            >
              <div>
                <p className="rounded-2xl border border-border/80 bg-background/70 px-4 py-3 text-sm font-medium italic text-muted-foreground">
                  {item.problem}
                </p>
                <div className="mt-6 flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary">
                    <CheckCircle2 className="size-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">{item.solutionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.solution}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 flex justify-center">
          <PillRouterLink to="/about" variant="outline" className="px-6 py-3">
            See How Our Studio Works <ArrowRight className="size-4" />
          </PillRouterLink>
        </div>
      </div>
    </section>
  );
}
