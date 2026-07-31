import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./Reveal";

type Service = "regular" | "oneoff" | "deep";

const PRICES: Record<Service, Record<string, number>> = {
  regular: {
    "1-1": 70, "1-2": 85, "2-1": 90, "2-2": 105,
    "3-1": 115, "3-2": 130, "4-1": 140, "4-2": 155,
  },
  oneoff: {
    "1-1": 95, "1-2": 110, "2-1": 120, "2-2": 140,
    "3-1": 155, "3-2": 175, "4-1": 190, "4-2": 215,
  },
  deep: {
    "1-1": 140, "1-2": 160, "2-1": 170, "2-2": 190,
    "3-1": 210, "3-2": 240, "4-1": 260, "4-2": 295,
  },
};

const SERVICE_LABEL: Record<Service, string> = {
  regular: "Regular clean",
  oneoff: "One-off clean",
  deep: "Deep clean",
};

type Frequency = "weekly" | "fortnightly" | "monthly";

const FREQUENCY: { id: Frequency; label: string; note: string; multiplier: number }[] = [
  { id: "weekly", label: "Weekly", note: "Least build-up between visits — best value per clean", multiplier: 0.95 },
  { id: "fortnightly", label: "Fortnightly", note: "Most popular — the balance most homes settle on", multiplier: 1 },
  { id: "monthly", label: "Monthly", note: "More time between visits means more work, so slightly more", multiplier: 1.1 },
];

const EXTRAS: { id: string; label: string; price: number }[] = [
  { id: "oven", label: "Inside oven", price: 35 },
  { id: "fridge", label: "Inside fridge", price: 20 },
  { id: "windows", label: "Interior windows", price: 25 },
  { id: "linen", label: "Change bed linen", price: 10 },
  { id: "ironing", label: "Ironing (per hour)", price: 20 },
  { id: "cupboards", label: "Inside kitchen cupboards", price: 30 },
];

const STEPS = ["Service", "Property", "Frequency", "Extras"] as const;
type Step = 0 | 1 | 2 | 3;

export function Calculator() {
  const [step, setStep] = useState<Step>(0);
  const [beds, setBeds] = useState<number>(2);
  const [baths, setBaths] = useState<number>(1);
  const [service, setService] = useState<Service>("regular");
  const [frequency, setFrequency] = useState<Frequency>("fortnightly");
  const [extras, setExtras] = useState<string[]>([]);

  const extrasAllowed = service !== "deep";
  const activeExtras = extrasAllowed ? extras : [];

  const base = useMemo(() => {
    const raw = PRICES[service][`${beds}-${baths}`];
    if (service !== "regular") return raw;
    const m = FREQUENCY.find((f) => f.id === frequency)!.multiplier;
    return Math.round(raw * m);
  }, [beds, baths, service, frequency]);

  const extrasTotal = useMemo(
    () => activeExtras.reduce((sum, id) => sum + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0),
    [activeExtras]
  );

  const price = base + extrasTotal;
  const duration = useMemo(
    () => (service === "deep" ? 3 : service === "oneoff" ? 2.5 : 2) + beds * 0.5 + baths * 0.25,
    [beds, baths, service]
  );

  const [displayed, setDisplayed] = useState<number>(price);
  useEffect(() => {
    const from = displayed;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 500);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayed(Math.round(from + (price - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price]);

  const toggleExtra = (id: string) =>
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section id="calculator" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Instant price</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] tracking-tight">
              A few quick questions.
              <br />
              <span className="text-gradient italic">Your free weekends back.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              No account. No email. No pressure. Just an honest quote — the same one your cleaner will charge.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-[1fr_1.05fr]">
            {/* Left: stepper */}
            <div className="glass-card rounded-3xl p-5 sm:p-7">
              <Progress step={step} />

              <div className="mt-6 space-y-6">
                {step === 0 && (
                  <FlowStep title="What kind of clean?" subtitle="Choose the service that fits where you are right now.">
                    <div className="grid gap-2">
                      <BigOption
                        selected={service === "regular"}
                        onClick={() => setService("regular")}
                        title="Regular"
                        desc="Weekly, fortnightly or monthly — a home that stays lovely"
                      />
                      <BigOption
                        selected={service === "oneoff"}
                        onClick={() => setService("oneoff")}
                        title="One-off"
                        desc="A single visit, whenever life gets busy"
                      />
                      <BigOption
                        selected={service === "deep"}
                        onClick={() => setService("deep")}
                        title="Deep"
                        desc="Top-to-bottom: oven, fridge, cupboards, grout & more"
                      />
                    </div>
                    <StepFooter onNext={() => setStep(1)} />
                  </FlowStep>
                )}
                {step === 1 && (
                  <FlowStep title="Tell us about your home" subtitle="We size the clean around the property.">
                    <ChipGroup options={[1, 2, 3, 4]} value={beds} onChange={setBeds} label="Bedrooms" />
                    <ChipGroup options={[1, 2]} value={baths} onChange={setBaths} label="Bathrooms" />
                    <StepFooter onBack={() => setStep(0)} onNext={() => setStep(2)} />
                  </FlowStep>
                )}
                {step === 2 && (
                  <FlowStep
                    title={service === "regular" ? "How often?" : "Your schedule"}
                    subtitle={
                      service === "regular"
                        ? "The longer between visits, the more there is to do — so pricing reflects that."
                        : "This is a single visit, so there's nothing to choose here."
                    }
                  >
                    {service === "regular" ? (
                      <div className="grid gap-2">
                        {FREQUENCY.map((f) => {
                          const raw = PRICES.regular[`${beds}-${baths}`];
                          return (
                            <button
                              key={f.id}
                              onClick={() => setFrequency(f.id)}
                              className={`rounded-2xl border px-4 py-3 text-left transition duration-200 ${
                                frequency === f.id
                                  ? "border-primary bg-primary-soft shadow-sm"
                                  : "border-border bg-white hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <span className={`text-sm font-semibold ${frequency === f.id ? "text-primary" : "text-foreground"}`}>
                                  {f.label}
                                </span>
                                <span className="shrink-0 text-sm font-semibold text-foreground">
                                  £{Math.round(raw * f.multiplier)}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground">{f.note}</p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-border bg-white px-4 py-5 text-sm text-muted-foreground">
                        {SERVICE_LABEL[service]} is a one-time visit — pick a date that suits you at booking.
                      </div>
                    )}
                    <StepFooter onBack={() => setStep(1)} onNext={() => setStep(3)} />
                  </FlowStep>
                )}
                {step === 3 && (
                  <FlowStep
                    title="Anything extra?"
                    subtitle={
                      extrasAllowed
                        ? "Optional — add only what you need."
                        : "Deep cleans already include ovens, fridges, cupboards and more."
                    }
                  >
                    {extrasAllowed ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        {EXTRAS.map((e) => {
                          const on = extras.includes(e.id);
                          return (
                            <button
                              key={e.id}
                              onClick={() => toggleExtra(e.id)}
                              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition duration-200 ${
                                on ? "border-primary bg-primary-soft text-primary" : "border-border bg-white hover:border-primary/40"
                              }`}
                            >
                              <span className="min-w-0 font-medium">{e.label}</span>
                              <span className="shrink-0 text-xs font-semibold">+£{e.price}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-border bg-white px-4 py-5 text-sm text-muted-foreground">
                        Nothing to add — it's all included.
                      </div>
                    )}
                    <StepFooter onBack={() => setStep(2)} hideNext />
                  </FlowStep>
                )}
              </div>
            </div>

            {/* Right: live receipt */}
            <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-white to-primary-soft/40 p-6 shadow-lift sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your estimate</p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" /> Live
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-6xl leading-none tracking-tight text-foreground sm:text-8xl">
                  £{displayed}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Approx {duration.toFixed(1)} hours · {beds}-bed · {baths}-bath · {SERVICE_LABEL[service].toLowerCase()}
              </p>

              <div className="mt-6 space-y-2 text-sm">
                <Line
                  label={service === "regular" ? `${SERVICE_LABEL.regular} · ${frequency}` : SERVICE_LABEL[service]}
                  value={`£${base}`}
                />
                {activeExtras.map((id) => {
                  const e = EXTRAS.find((x) => x.id === id)!;
                  return <Line key={id} label={e.label} value={`+£${e.price}`} />;
                })}
                <Line label="Products (eco-friendly)" value="Included" />
                <Line label="Travel across Cheshire" value="Included" />
                <div className="my-3 h-px bg-border" />
                <Line label="Deposit" value="£0" bold />
                <Line label="Total after clean" value={`£${price}`} bold />
              </div>

              <a href="#book" className="btn-primary mt-6 w-full">
                Book this clean →
              </a>

              <ul className="mt-5 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                {["No hidden charges", "Eco products", "No deposit", "Pay after clean"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Progress({ step }: { step: Step }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span>Step {step + 1} of {STEPS.length}</span>
        <span className="text-primary">{STEPS[step]}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-sky transition-[width] duration-500 ease-out"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

function FlowStep({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="animate-rise space-y-4">
      <div>
        <h3 className="text-2xl tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function ChipGroup({ options, value, onChange, label }: { options: number[]; value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`aspect-square rounded-2xl border text-lg font-semibold transition duration-200 ${
              value === o
                ? "border-primary bg-primary text-primary-foreground shadow-lift"
                : "border-border bg-white text-foreground hover:-translate-y-0.5 hover:border-primary/40"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function BigOption({ selected, onClick, title, desc }: { selected: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition duration-200 ${
        selected
          ? "border-primary bg-primary text-primary-foreground shadow-lift"
          : "border-border bg-white hover:-translate-y-0.5 hover:border-primary/40"
      }`}
    >
      <span className="block text-lg font-semibold">{title}</span>
      <span className={`text-xs ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{desc}</span>
    </button>
  );
}

function StepFooter({ onBack, onNext, nextLabel = "Continue", hideNext }: { onBack?: () => void; onNext?: () => void; nextLabel?: string; hideNext?: boolean }) {
  return (
    <div className="flex items-center justify-between pt-2">
      {onBack ? (
        <button onClick={onBack} className="rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground">← Back</button>
      ) : <span />}
      {!hideNext && onNext && (
        <button onClick={onNext} className="btn-primary px-5 py-2.5 text-sm">
          {nextLabel} →
        </button>
      )}
    </div>
  );
}

function Line({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className={`min-w-0 capitalize ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{label}</span>
      <span className={`shrink-0 capitalize ${bold ? "font-semibold text-foreground" : "text-foreground"}`}>{value}</span>
    </div>
  );
}
