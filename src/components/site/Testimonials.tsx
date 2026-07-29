import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    name: "Emily", place: "Chester",
    text: "Booking took a minute and the same cleaner has come every fortnight for six months now. Genuinely lovely, and my kitchen has never looked better.",
    rating: 5,
  },
  {
    name: "James", place: "Ellesmere Port",
    text: "I liked that I could pay after — no deposits, no faffing about. Priced exactly what the calculator said. Refreshingly honest.",
    rating: 5,
  },
  {
    name: "Priya", place: "Northwich",
    text: "The eco products don't have that horrible chemical smell. My little one has asthma so it matters. Amanda is brilliant.",
    rating: 5,
  },
  {
    name: "Tom", place: "Frodsham",
    text: "Booked an end-of-tenancy the day before. Landlord returned the full deposit without a word. Highly recommend.",
    rating: 5,
  },
  {
    name: "Sofia", place: "Cheshire",
    text: "Feels like a proper local business. Friendly texts, on time, and the loyalty half-price on the fifth clean is a really nice touch.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">In their words</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Loved by <span className="text-gradient italic">homes across Cheshire.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <figure className="surface-card h-full p-6">
                <div className="flex text-primary">
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <span key={k}>★</span>
                  ))}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">
                  "{r.text}"
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-sapphire text-sm font-semibold text-primary-foreground">
                    {r.name[0]}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.place}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
