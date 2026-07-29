import { Reveal } from "./Reveal";

const REGULAR = [
  "Kitchen", "Bathrooms", "Bedrooms", "Living areas",
  "Dusting", "Vacuuming", "Mopping", "Mirrors",
  "Bins", "Message on arrival", "Same cleaner where possible", "Pay after clean",
];

const DEEP_EXTRA = [
  "Inside cupboards", "Oven", "Fridge", "Behind appliances",
  "Grout cleaning", "Limescale removal", "Skirting boards", "Window frames",
  "Light switches", "Door handles", "Wardrobes", "Deep sanitisation",
];

export function Comparison() {
  return (
    <section id="comparison" className="bg-gradient-to-b from-transparent to-primary-soft/40 py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Compare</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Regular vs Deep,
              <span className="text-gradient italic"> at a glance.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          <Reveal delay={80}>
            <Card
              title="Regular clean"
              price="from £70"
              desc="A consistent, spotless home — same trusted cleaner, weekly or fortnightly."
              items={REGULAR}
            />
          </Reveal>
          <Reveal delay={160}>
            <Card
              title="Deep clean"
              price="from £140"
              desc="Everything in a regular clean, plus the deep, tucked-away work."
              items={[...REGULAR, ...DEEP_EXTRA]}
              featured
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Card({
  title, price, desc, items, featured,
}: {
  title: string; price: string; desc: string; items: string[]; featured?: boolean;
}) {
  return (
    <div
      className={`surface-card overflow-hidden p-6 sm:p-8 ${
        featured ? "border-primary/40 bg-gradient-to-br from-white to-primary-soft/60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl tracking-tight">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
        </div>
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">{price}</span>
      </div>

      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-2 text-sm text-foreground/85">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-primary">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            </span>
            {it}
          </li>
        ))}
      </ul>

      <a href="#book" className={`mt-7 inline-flex ${featured ? "btn-primary" : "btn-ghost"}`}>
        Book {title.toLowerCase()} →
      </a>
    </div>
  );
}
