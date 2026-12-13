import { homeMetrics } from "@/lib/site-data";

export function HomeMetrics() {
  return (
    <section aria-label="Promotion Hub impact metrics" className="px-5 pb-12 sm:px-8 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <dl className="grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {homeMetrics.map((item) => (
            <div
              key={item.label}
              className="reveal bg-card px-7 py-7 transition-colors duration-300 hover:bg-sun-soft/45"
            >
              <dt className="text-xs font-bold tracking-[0.18em] text-amber uppercase">{item.label}</dt>
              <dd className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {item.value}
              </dd>
              <p className="mt-1.5 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
