import { homeMetrics } from "@/lib/site-data";

export function HomeMetrics() {
  return (
    <section aria-label="Promotion Hub impact metrics" className="px-4 pb-8 sm:px-8 sm:pb-12 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-soft sm:rounded-[2rem] lg:grid-cols-4">
          {homeMetrics.map((item, idx) => (
            <div
              key={item.label}
              className={`bg-card px-4 py-5 transition-colors duration-300 hover:bg-sun-soft/45 sm:px-7 sm:py-7 lg:border-b-0 ${
                idx < 2 ? "border-b border-border" : ""
              } ${idx % 2 === 0 ? "border-r border-border" : ""} ${
                idx < 3 ? "lg:border-r lg:border-border" : "lg:border-r-0"
              }`}
            >
              <dt className="text-[10px] font-bold tracking-[0.16em] text-amber uppercase sm:text-xs sm:tracking-[0.18em]">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-2xl font-extrabold tracking-tight text-foreground sm:mt-2 sm:text-4xl">
                {item.value}
              </dd>
              <p className="mt-1 text-xs text-muted-foreground sm:mt-1.5 sm:text-sm">{item.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
