import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const STEPS = [
  { n: 1, title: "Book online", desc: "Answer 4 quick questions. Done in under a minute." },
  { n: 2, title: "We confirm", desc: "You'll get a text confirming your booking details and arrival time." },
  { n: 3, title: "Cleaner arrives", desc: "Same friendly face where possible. Products included." },
  { n: 4, title: "Cleaning completed", desc: "A quiet, thorough clean using non-toxic eco products." },
  { n: 5, title: "Pay when happy", desc: "Only after you've checked. Cash or card on the day." },
];

export function Timeline() {
  const [visible, setVisible] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll("[data-step]") ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const n = Number((e.target as HTMLElement).dataset.step);
            setVisible((v) => Math.max(v, n));
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">How it works</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Booking a clean,
              <span className="text-gradient italic"> effortlessly simple.</span>
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative mx-auto mt-14 max-w-4xl">
          {/* Vertical connector */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />

          <ul className="space-y-8">
            {STEPS.map((s) => {
              const active = visible >= s.n;
              return (
                <li
                  key={s.n}
                  data-step={s.n}
                  className={`relative grid items-start gap-4 sm:grid-cols-2 sm:gap-16 ${
                    s.n % 2 === 0 ? "sm:[&>div:first-child]:order-2 sm:[&>div:first-child]:text-left sm:text-right" : ""
                  }`}
                >
                  <div className="pl-14 sm:pl-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">Step {s.n}</p>
                    <h3 className="mt-1 text-xl tracking-tight sm:text-2xl">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <div />
                  {/* Dot */}
                  <div
                    className={`absolute left-5 top-1 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-2 bg-background font-display text-sm transition-all duration-700 sm:left-1/2 ${
                      active
                        ? "border-primary bg-gradient-to-br from-primary to-sapphire text-white shadow-lift"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {s.n}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
