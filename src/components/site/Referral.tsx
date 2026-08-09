import { Reveal } from "./Reveal";
import { PhoneLink } from "./PhoneLink";
import { CALENDLY_URL } from "@/lib/site-config";

const steps = [
  { n: 1, t: "Tell a friend", d: "Share our name with someone who'd love a cleaner home." },
  { n: 2, t: "They book a clean", d: "They mention your name when they book with us." },
  { n: 3, t: "You get 20% off", d: "Your next eligible clean is 20% off — automatically." },
];

export function Referral() {
  return (
    <section id="referral" className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-primary/30 bg-gradient-to-br from-navy via-sapphire to-primary p-8 text-primary-foreground sm:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-sky/25 blur-3xl" />

            <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                  Refer a friend
                </span>
                <h2 className="mt-5 text-[clamp(2rem,5.5vw,3.6rem)] leading-[1.05] tracking-tight">
                  Love your clean? Refer a friend and get{" "}
                  <span className="italic">20% off your next clean</span> 💙
                </h2>
                <p className="mt-4 max-w-xl text-white/85">
                  When your friend books a clean with Clean Space UK, you'll receive 20% off your
                  next eligible clean. It's our way of saying thank you for the recommendation.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <PhoneLink className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:shadow-lift sm:w-auto">
                    Refer a friend →
                  </PhoneLink>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
                  >
                    Book a clean
                  </a>
                </div>
                <p className="mt-4 text-xs text-white/65">
                  Discount applies to one clean per successful referral, once your friend's first
                  clean is completed.
                </p>
              </div>

              <div className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                  How it works
                </p>
                <ol className="mt-4 space-y-4">
                  {steps.map((s) => (
                    <li key={s.n} className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 font-display text-sm text-white">
                        {s.n}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">{s.t}</span>
                        <span className="block text-xs text-white/75">{s.d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
