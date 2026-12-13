import { processSteps } from "@/lib/site-data";
import { SectionHeading } from "./shared";

export function ProcessSteps() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How We Work"
          sub="A predictable monthly workflow so you stay focused on running your business while we run your content."
        >
          From Shoot Day to <span className="serif-accent">Real Leads</span>
        </SectionHeading>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <li
              key={item.step}
              className="reveal rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
            >
              <span className="serif-accent text-4xl leading-none text-amber">{item.step}</span>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight">{item.title}</h3>
              <p className="mt-1 text-xs font-semibold tracking-wide text-foreground/70 uppercase">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
