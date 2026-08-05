import { Reveal } from "./Reveal";

const REGULAR = [
  "Kitchen", "Bathrooms", "Bedrooms", "Living areas",
  "Dusting", "Vacuuming", "Mopping", "Mirrors",
  "Bins", "Arrival notification", "Same trusted cleaner whenever possible", "Secure payment after completion",
];

const DEEP_EXTRA = [
  "Inside cupboards", "Oven", "Fridge", "Behind appliances",
  "Grout cleaning", "Limescale removal", "Skirting boards", "Window frames",
  "Light switches", "Door handles", "Wardrobes", "Deep sanitisation",
];

const EXTRAS = [
  { name: "Inside Oven", note: "Degreased, racks included" },
  { name: "Inside Fridge", note: "Emptied, wiped, deodorised" },
  { name: "Interior Windows", note: "Glass, sills and frames" },
  { name: "Change Bed Linen", note: "Fresh sheets, beds made" },
  { name: "Ironing", note: "By the hour, folded and hung" },
  { name: "Inside Kitchen Cupboards", note: "Cleared, wiped, restacked" },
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
              priceNote="Weekly & fortnightly"
              desc="Enjoy a consistently spotless home without the stress. Perfect for busy professionals, families and anyone who values their free time."
              items={REGULAR}
            />
          </Reveal>
          <Reveal delay={160}>
            <Card
              title="Deep clean"
              price="from £140"
              priceNote="One-off service"
              desc="Our most comprehensive cleaning service. Ideal for seasonal resets, moving home or bringing a property back to its best."
              items={[...REGULAR, ...DEEP_EXTRA]}
              featured
            />
          </Reveal>
        </div>

        {/* Optional extras */}
        <div className="mx-auto mt-14 max-w-5xl">
          <Reveal>
            <div className="grid gap-3 sm:flex sm:items-end sm:justify-between">
              <div className="min-w-0">
                <span className="eyebrow">Optional extras</span>
                <h3 className="mt-3 text-2xl tracking-tight sm:text-3xl">
                  Add a little more, <span className="text-gradient italic">only if you need it.</span>
                </h3>
              </div>
              <p className="max-w-xs text-sm text-muted-foreground">
                Available with Regular and One-off cleans. Deep cleans already include most of these as standard.
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map((e, i) => (
              <Reveal key={e.name} delay={i * 60}>
                <div className="surface-card group h-full p-5 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <PlusIcon />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{e.name}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{e.note}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-5 text-center text-xs text-muted-foreground">
              Extras can be selected during booking.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Card({
  title, price, priceNote, desc, items, featured,
}: {
  title: string; price: string; priceNote: string; desc: string; items: string[]; featured?: boolean;
}) {
  return (
    <div
      className={`surface-card h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-8 ${
        featured ? "border-primary/40 bg-gradient-to-br from-white to-primary-soft/60" : ""
      }`}
    >
      <div className="flex flex-col-reverse items-start gap-3 sm:grid sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <h3 className="text-2xl tracking-tight">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
        </div>
        <div className="shrink-0 rounded-2xl bg-primary-soft px-3 py-2 text-left sm:text-right">
          <span className="block text-xs font-semibold text-primary">{price}</span>
          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-wider text-primary/70">{priceNote}</span>
        </div>
      </div>

      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-sm text-foreground/85">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            </span>
            <span className="min-w-0">{it}</span>
          </li>
        ))}
      </ul>

      <a href="https://calendly.com/cleanspaceuk/book" target="_blank" rel="noopener noreferrer" className={`mt-7 inline-flex ${featured ? "btn-primary" : "btn-ghost"}`}>
        Book {title.toLowerCase()} →
      </a>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
