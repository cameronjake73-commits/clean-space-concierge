import { Reveal } from "./Reveal";
import eco from "@/assets/eco.jpg";

const BENEFITS = ["Children", "Babies", "Pets", "Asthma", "Allergies", "No harsh smells", "Safer home", "Better for the planet"];

export function EcoSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={eco}
                alt="Non-toxic eco cleaning products"
                className="aspect-[5/4] w-full rounded-3xl object-cover shadow-lift"
                loading="lazy"
                width={1400} height={1000}
              />
              <div className="glass-card absolute -bottom-6 -right-4 rounded-2xl px-4 py-3 shadow-lift sm:-right-6">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">100% Non-toxic</p>
                <p className="text-sm font-semibold text-foreground">Plant-based · Fragrance-safe</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal><span className="eyebrow">Eco products</span></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
                Non-toxic products.
                <br />
                <span className="text-gradient italic">In every home we clean.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-muted-foreground">
                Traditional cleaners leave harsh residues and headache-inducing smells. Ours don't.
                Every product we use is plant-based, non-toxic and safe for the people you care most about.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-2">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-foreground/85">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-primary">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
