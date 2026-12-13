import { packageFaqs } from "@/lib/site-data";
import { SectionHeading } from "./shared";

export function PackageFaqs() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Common Questions"
          sub="Clear answers before you pick your monthly growth package."
        >
          Frequently Asked <span className="serif-accent">Questions</span>
        </SectionHeading>

        <dl className="mt-12 grid gap-5 sm:grid-cols-2">
          {packageFaqs.map((faq) => (
            <div
              key={faq.q}
              className="reveal rounded-3xl border border-border bg-card p-7 shadow-soft"
            >
              <dt className="text-lg font-bold tracking-tight text-foreground">{faq.q}</dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
