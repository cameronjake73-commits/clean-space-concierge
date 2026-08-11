import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

const AREAS: { name: string; top: string; left: string; note: string; to?: string }[] = [
  { name: "Chester", top: "40%", left: "35%", note: "Now taking bookings", to: "/chester" },
  { name: "Ellesmere Port", top: "22%", left: "30%", note: "Now taking bookings", to: "/ellesmere-port" },
  { name: "Cheshire", top: "58%", left: "58%", note: "Weekly, fortnightly & monthly" },
];



export function AreaMap() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="areas" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Where we clean</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Serving <span className="text-gradient italic">Cheshire &amp; beyond.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Tap a location to see availability. Not sure if we cover you? Ask.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mx-auto mt-10 grid max-w-6xl gap-4 lg:grid-cols-[1.4fr_0.9fr]">
            {/* Stylised satellite */}
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-lift"
              style={{
                background: `
                  radial-gradient(circle at 30% 40%, oklch(0.42 0.10 260 / 0.35), transparent 40%),
                  radial-gradient(circle at 70% 65%, oklch(0.4 0.14 240 / 0.4), transparent 45%),
                  linear-gradient(160deg, oklch(0.22 0.09 262) 0%, oklch(0.34 0.15 260) 100%)
                `,
              }}
            >
              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(1 0 0 / 0.08) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.08) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              {/* Rivers/roads */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" fill="none">
                <path d="M20 220 Q 100 180 180 210 T 380 160" stroke="oklch(0.72 0.12 240 / 0.5)" strokeWidth="2" />
                <path d="M40 60 Q 140 120 240 100 T 360 240" stroke="oklch(0.72 0.12 240 / 0.3)" strokeWidth="1.5" />
              </svg>

              {/* Markers */}
              {AREAS.map((a, i) => (
                <button
                  key={a.name}
                  onClick={() => setActive(active === i ? null : i)}
                  onMouseEnter={() => setActive(i)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: a.top, left: a.left }}
                >
                  <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white shadow-glow transition group-hover:scale-110">
                    <span className="absolute inset-0 rounded-full bg-primary/40 pulse-dot" />
                    <span className="relative h-3 w-3 rounded-full bg-primary" />
                  </span>
                  {active === i && (
                    <div className="glass-card animate-rise absolute left-1/2 top-full mt-2 w-max -translate-x-1/2 rounded-2xl px-3 py-2 text-left shadow-lift">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{a.name}</p>
                      <p className="text-[11px] text-muted-foreground">{a.note}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="grid content-start gap-3">
              {AREAS.map((a, i) => {
                const cls = `surface-card flex items-center justify-between gap-3 px-5 py-4 text-left ${
                  active === i ? "!border-primary/40 !shadow-lift" : ""
                }`;
                const inner = (
                  <>
                    <div>
                      <p className="font-display text-lg tracking-tight">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.note}</p>
                    </div>
                    <span className="rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      {a.to ? "View →" : "Book →"}
                    </span>
                  </>
                );
                return a.to ? (
                  <Link
                    key={a.name}
                    to={a.to}
                    onMouseEnter={() => setActive(i)}
                    className={`group ${cls}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <a
                    key={a.name}
                    href="https://calendly.com/cleanspaceuk/book"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActive(i)}
                    className={`group ${cls}`}
                  >
                    {inner}
                  </a>
                );
              })}
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
