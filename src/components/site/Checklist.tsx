import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const CHECKLIST = [
  "Kitchen", "Bathrooms", "Bedrooms", "Living areas",
  "Dusting", "Vacuuming", "Mopping", "Eco products", "Final inspection",
];

export function Checklist() {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const seen = Math.max(0, Math.min(total, vh - rect.top));
      const p = seen / total;
      const idx = Math.min(CHECKLIST.length, Math.floor(p * CHECKLIST.length * 1.2));
      setProgress(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={ref} className="bg-gradient-to-b from-primary-soft/40 to-transparent py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">What we do</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              A checklist that <span className="text-gradient italic">ticks itself off.</span>
            </h2>
          </Reveal>
        </div>
        <ul className="mx-auto mt-10 grid max-w-3xl gap-2 rounded-3xl border border-border bg-white p-4 shadow-soft sm:p-6">
          {CHECKLIST.map((item, i) => {
            const done = i < progress;
            return (
              <li
                key={item}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
                  done ? "bg-primary-soft/70" : "bg-secondary/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full border-2 transition ${
                      done ? "border-primary bg-primary text-primary-foreground" : "border-border text-transparent"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                  <span className={`font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>{item}</span>
                </div>
                <span className={`text-xs font-semibold ${done ? "text-primary" : "text-muted-foreground/60"}`}>
                  {done ? "Done" : "…"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
