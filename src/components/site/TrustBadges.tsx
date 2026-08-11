import { Reveal } from "./Reveal";

const BADGES = [
  { title: "No deposit, ever", note: "Nothing to pay when you book", icon: LockIcon },
  { title: "Pay after your clean", note: "Only once the job is done and you're happy", icon: ShieldIcon },
  { title: "Eco-friendly products", note: "Non-toxic, safe around kids and pets", icon: LeafIcon },
  { title: "100% satisfaction guarantee", note: "Not right? We come back and fix it free", icon: StarIcon },
  { title: "Reliable & friendly service", note: "On time, with a message on arrival", icon: ClockIcon },
  { title: "Same trusted cleaner", note: "Whenever possible, every visit", icon: HeartIcon },
];


export function TrustBadges({ heading, intro }: { heading?: React.ReactNode; intro?: string } = {}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Why homeowners choose us</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              {heading ?? (
                <>
                  Trust, built in from
                  <span className="text-gradient italic"> the very first clean.</span>
                </>
              )}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              {intro ??
                "We're a new Cheshire business with old-fashioned standards — so we've made every part of booking us feel safe, clear and easy."}
            </p>
          </Reveal>
        </div>


        <div className="mx-auto mt-12 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BADGES.map((b, i) => (
            <Reveal key={b.title} delay={i * 70}>
              <div className="surface-card group h-full p-6 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-soft text-primary transition duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                  <b.icon />
                </span>
                <p className="mt-4 font-semibold tracking-tight text-foreground">{b.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const svg = {
  width: 18, height: 18, viewBox: "0 0 24 24", fill: "none",
  stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
};

function ShieldIcon() { return <svg {...svg}><path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" /><path d="m9 12 2 2 4-4" /></svg>; }
function LeafIcon() { return <svg {...svg}><path d="M4 20c0-8 6-13 16-13 0 9-5 14-12 14H4z" /><path d="M4 20c3-5 7-8 11-9.5" /></svg>; }
function LockIcon() { return <svg {...svg}><rect x="4" y="10" width="16" height="10" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>; }
function StarIcon() { return <svg {...svg}><path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8L12 4z" /></svg>; }
function ClockIcon() { return <svg {...svg}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>; }
function HeartIcon() { return <svg {...svg}><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z" /></svg>; }
