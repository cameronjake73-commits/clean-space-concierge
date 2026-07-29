import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./Reveal";

const PRICES: Record<"regular" | "deep", Record<string, number>> = {
  regular: {
    "1-1": 70, "1-2": 85, "2-1": 90, "2-2": 105,
    "3-1": 115, "3-2": 130, "4-1": 140, "4-2": 155,
  },
  deep: {
    "1-1": 140, "1-2": 160, "2-1": 170, "2-2": 190,
    "3-1": 210, "3-2": 240, "4-1": 260, "4-2": 295,
  },
};

type Step = 0 | 1 | 2 | 3;

export function Calculator() {
  const [step, setStep] = useState<Step>(0);
  const [beds, setBeds] = useState<number>(2);
  const [baths, setBaths] = useState<number>(1);
  const [service, setService] = useState<"regular" | "deep">("regular");
  const [frequency, setFrequency] = useState<"weekly" | "fortnightly" | "one-off">("fortnightly");

  const price = useMemo(() => PRICES[service][`${beds}-${baths}`], [beds, baths, service]);
  const duration = useMemo(() => (service === "deep" ? 3 : 2) + beds * 0.5 + baths * 0.25, [beds, baths, service]);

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

  return (
    <section id="calculator" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Instant price</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] tracking-tight">
              Answer four questions.
              <br />
              <span className="text-gradient italic">See your price in seconds.</span>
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
                  <FlowStep
                    title="How many bedrooms?"
                    subtitle="We size the clean around the property."
                  >
                    <ChipGroup options={[1, 2, 3, 4]} value={beds} onChange={setBeds} suffix="bed" />
                    <StepFooter onNext={() => setStep(1)} />
                  </FlowStep>
                )}
                {step === 1 && (
                  <FlowStep title="Bathrooms?" subtitle="Bathrooms take extra care and time.">
                    <ChipGroup options={[1, 2]} value={baths} onChange={setBaths} suffix="bath" />
                    <StepFooter onBack={() => setStep(0)} onNext={() => setStep(2)} />
                  </FlowStep>
                )}
                {step === 2 && (
                  <FlowStep title="Regular or deep?" subtitle="Deep cleans include ovens, fridges & more.">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <BigOption
                        selected={service === "regular"}
                        onClick={() => setService("regular")}
                        title="Regular"
                        desc="Maintain a spotless home"
                      />
                      <BigOption
                        selected={service === "deep"}
                        onClick={() => setService("deep")}
                        title="Deep"
                        desc="Everything, top-to-bottom"
                      />
                    </div>
                    <StepFooter onBack={() => setStep(1)} onNext={() => setStep(3)} />
                  </FlowStep>
                )}
                {step === 3 && (
                  <FlowStep title="How often?" subtitle="Same cleaner every visit where possible.">
                    <div className="grid gap-2">
                      {(["weekly", "fortnightly", "one-off"] as const).map((f) => (
                        <button
                          key={f}
                          onClick={() => setFrequency(f)}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${
                            frequency === f
                              ? "border-primary bg-primary-soft text-primary"
                              : "border-border bg-white hover:border-primary/40"
                          }`}
                        >
                          <span className="font-semibold capitalize">{f}</span>
                          <span className="text-xs text-muted-foreground">
                            {f === "weekly" && "Best value · same cleaner"}
                            {f === "fortnightly" && "Most popular"}
                            {f === "one-off" && "Just this once"}
                          </span>
                        </button>
                      ))}
                    </div>
                    <StepFooter onBack={() => setStep(2)} nextLabel="Show price" onNext={() => setStep(3)} hideNext />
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
                <span className="font-display text-7xl leading-none tracking-tight text-foreground sm:text-8xl">
                  £{displayed}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Approx {duration.toFixed(1)} hours · {beds}-bed · {baths}-bath · {service}
              </p>

              <div className="mt-6 space-y-2 text-sm">
                <Line label={`${service === "deep" ? "Deep" : "Regular"} clean`} value={`£${price}`} />
                <Line label="Products (eco-friendly)" value="Included" />
                <Line label="Travel across Cheshire" value="Included" />
                <Line label="Frequency" value={frequency} />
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
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-primary-soft text-primary">✓</span>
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
  const labels = ["Property", "Service", "Details", "Frequency"];
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span>Step {step + 1} of 4</span>
        <span>{labels[step]}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-sky transition-[width] duration-500"
          style={{ width: `${((step + 1) / 4) * 100}%` }}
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

function ChipGroup({ options, value, onChange, suffix }: { options: number[]; value: number; onChange: (v: number) => void; suffix: string }) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`group aspect-square rounded-2xl border transition ${
            value === o
              ? "border-primary bg-primary text-primary-foreground shadow-lift"
              : "border-border bg-white text-foreground hover:border-primary/40"
          }`}
        >
          <span className="block text-3xl font-semibold">{o}</span>
          <span className={`text-[10px] uppercase tracking-wider ${value === o ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{suffix}</span>
        </button>
      ))}
    </div>
  );
}

function BigOption({ selected, onClick, title, desc }: { selected: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition ${
        selected
          ? "border-primary bg-primary text-primary-foreground shadow-lift"
          : "border-border bg-white hover:border-primary/40"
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
    <div className="flex items-center justify-between">
      <span className={`capitalize ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{label}</span>
      <span className={`capitalize ${bold ? "font-semibold text-foreground" : "text-foreground"}`}>{value}</span>
    </div>
  );
}
