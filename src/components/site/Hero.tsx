import { useEffect, useMemo, useRef, useState } from "react";
import hero from "@/assets/hero.jpg";
import { Reveal } from "./Reveal";
import {
  BATHROOM_OPTIONS,
  BEDROOM_OPTIONS,
  SERVICE_LABEL,
  getPrice,
  isAvailable,
  type Service as ServiceType,
} from "@/lib/pricing";
import { calendlyUrl } from "@/lib/site-config";

export function Hero() {
  const [beds, setBeds] = useState<number>(2);
  const [baths, setBaths] = useState<number>(1);
  const [service, setService] = useState<ServiceType>("regular");

  useEffect(() => {
    if (!isAvailable(service, beds, baths)) setBaths(1);
  }, [service, beds, baths]);

  const price = useMemo(
    () => getPrice(service, beds, baths, "fortnightly") ?? 0,
    [beds, baths, service]
  );

  const duration = useMemo(() => {
    const base = service === "deep" ? 3 : service === "oneoff" ? 2.5 : 2;
    return base + beds * 0.5 + baths * 0.25;
  }, [beds, baths, service]);


  // animated price
  const [displayed, setDisplayed] = useState<number>(price);
  const prev = useRef(price);
  useEffect(() => {
    const from = prev.current;
    prev.current = price;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 420);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayed(Math.round(from + (price - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [price]);

  return (
    <section className="relative overflow-hidden bg-mesh pt-24 sm:pt-28">
      {/* Decorative background image */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-32 top-72 h-[420px] w-[420px] rounded-full bg-sky/15 blur-3xl" />
      </div>

      <div className="container-page pb-16 pt-8 sm:pb-24 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: copy */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
                Now taking bookings in Chester, Cheshire and Ellesmere Port
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.02] tracking-tight text-foreground">
                A cleaner home.
                <br />
                <span className="text-gradient italic">Without the stress.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                Get your weekends back. Friendly local cleaners across Cheshire, transparent pricing,
                eco-friendly products — and you only pay once you're happy.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="https://calendly.com/cleanspaceuk/book" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Book my clean
                  <ArrowRight />
                </a>
                <a href="#calculator" className="btn-ghost">
                  Instant price calculator
                </a>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <ul className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 text-sm text-foreground/80 sm:grid-cols-4">
                {[
                  ["Eco", "Non-toxic products"],
                  ["No deposit", "0% upfront"],
                  ["Pay after", "When you're happy"],
                  ["Guarantee", "We'll redo it free"],
                ].map(([a, b]) => (

                  <li key={a} className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">{a}</span>
                    <span className="text-xs text-muted-foreground">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right: estimate card with orbiting chips */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Frame around card gives orbit space so floating chips never overlap */}
            <div className="relative px-2 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:px-4">

              {/* Floating chip: top-right */}
              <div className="floating absolute right-0 top-2 z-20 sm:right-2">
                <ChipCard>
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 pulse-dot" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Next slot</p>
                      <p className="text-sm font-semibold text-foreground">Wed · 10:00am</p>
                    </div>
                  </div>
                </ChipCard>
              </div>

              {/* Floating chip: bottom-left */}
              <div className="floating-slow absolute -bottom-2 left-0 z-20 sm:left-2">
                <ChipCard>
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-soft text-primary">
                      <BoltIcon />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Only</p>
                      <p className="text-sm font-semibold text-foreground">3 slots left this week</p>
                    </div>
                  </div>
                </ChipCard>
              </div>

              {/* Estimate card */}
              <div
                className="relative z-10 overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-lift"
                style={{
                  backgroundImage: `linear-gradient(180deg, oklch(1 0 0 / 0.85), oklch(1 0 0 / 0.85)), url(${hero})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Instant estimate</p>
                    <span className="text-[10px] font-medium text-emerald-600">Live</span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-6xl leading-none text-foreground">
                      £{displayed}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      · ~{duration.toFixed(1)}h
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {beds}-bed · {baths}-bath · {SERVICE_LABEL[service]}
                  </p>

                  {/* Toggle */}
                  <div className="mt-5 grid grid-cols-3 rounded-full bg-secondary p-1 text-xs font-semibold">
                    {(["regular", "oneoff", "deep"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setService(s)}
                        className={`rounded-full px-2 py-2 transition duration-200 ${
                          service === s ? "bg-white text-primary shadow-sm" : "text-muted-foreground"
                        }`}
                      >
                        {s === "regular" ? "Regular" : s === "oneoff" ? "One-off" : "Deep"}
                      </button>
                    ))}
                  </div>


                  {/* Selectors */}
                  <div className="mt-4 space-y-3">
                    <Selector label="Bedrooms" options={BEDROOM_OPTIONS} value={beds} onChange={setBeds} />
                    <Selector
                      label="Bathrooms"
                      options={BATHROOM_OPTIONS}
                      value={baths}
                      onChange={setBaths}
                      disabled={BATHROOM_OPTIONS.filter((b) => !isAvailable(service, beds, b))}
                    />
                  </div>

                  <a
                    href={calendlyUrl(`${SERVICE_LABEL[service]} · ${beds}-bed · ${baths}-bath · £${price}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-5 w-full"
                  >
                    Book this clean
                    <ArrowRight />
                  </a>
                  <p className="mt-3 text-center text-[11px] text-muted-foreground">
                    No deposit · Pay after cleaning · Cash or card
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChipCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass-card rounded-2xl px-3 py-2.5 shadow-lift">
      {children}
    </div>
  );
}

function Selector({
  label,
  options,
  value,
  onChange,
  disabled = [],
}: {
  label: string;
  options: number[];
  value: number;
  onChange: (v: number) => void;
  disabled?: number[];
}) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="grid grid-cols-5 gap-1.5">
        {options.map((o) => {
          const off = disabled.includes(o);
          return (
            <button
              key={o}
              onClick={() => !off && onChange(o)}
              disabled={off}
              className={`rounded-xl border py-2 text-sm font-semibold transition ${
                off
                  ? "cursor-not-allowed border-border/60 bg-secondary/60 text-muted-foreground/50"
                  : value === o
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-white text-foreground hover:border-primary/40"
              }`}
            >
              {o}
            </button>
          );
        })}
        {Array.from({ length: Math.max(0, 5 - options.length) }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
  );
}
