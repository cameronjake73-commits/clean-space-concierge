import { Reveal } from "./Reveal";

export function Loyalty() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-primary/30 bg-gradient-to-br from-navy via-sapphire to-primary p-8 text-primary-foreground sm:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-sky/25 blur-3xl" />

            <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                  Loyalty
                </span>
                <h2 className="mt-5 text-[clamp(2.2rem,6vw,4rem)] leading-[1.02] tracking-tight">
                  Your 5<sup className="text-2xl align-super">th</sup> clean is <span className="italic">half price.</span>
                </h2>
                <p className="mt-4 max-w-xl text-white/85">
                  After four completed cleans, your fifth is automatically 50% off. No vouchers.
                  No codes. No catches. Just a thank you for trusting us.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="https://calendly.com/cleanspaceuk/book" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:shadow-lift">
                    Start clean #1 →
                  </a>
                  <a href="#calculator" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                    See prices
                  </a>
                </div>
              </div>

              {/* Punch card */}
              <div className="relative">
                <div className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-lg">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Punch card</p>
                  <div className="mt-4 grid grid-cols-5 gap-3">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className={`aspect-square rounded-2xl border ${
                          n <= 4
                            ? "border-white/50 bg-white/25"
                            : "border-yellow-300/70 bg-gradient-to-br from-yellow-300/50 to-white/20"
                        } grid place-items-center`}
                      >
                        <span className="font-display text-xl text-white">
                          {n === 5 ? "½" : n}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-white/70">Automatic. No codes needed.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
