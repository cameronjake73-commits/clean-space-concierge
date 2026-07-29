import { useEffect, useRef, useState } from "react";
import { Reveal, useCountUp } from "./Reveal";

const STATS = [
  { n: 1240, suffix: "+", label: "Happy customers" },
  { n: 4300, suffix: "+", label: "Properties cleaned" },
  { n: 87, suffix: "%", label: "Repeat customers" },
  { n: 4.9, suffix: "/5", label: "Google rating", isFloat: true },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(true)),
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-16 sm:py-24">
      <div className="container-page">
        <Reveal>
          <div ref={ref} className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-white p-3 shadow-soft sm:grid-cols-4 sm:gap-2 sm:p-4">
            {STATS.map((s) => (
              <StatBlock key={s.label} stat={s} active={active} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatBlock({ stat, active }: { stat: typeof STATS[number]; active: boolean }) {
  const ref = useCountUp(stat.isFloat ? stat.n * 10 : stat.n, active);
  return (
    <div className="relative rounded-2xl bg-primary-soft/60 p-5 sm:p-6">
      <p className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
        {stat.isFloat ? <FloatStat refEl={ref} /> : <span ref={ref}>0</span>}
        <span className="text-primary">{stat.suffix}</span>
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{stat.label}</p>
    </div>
  );
}

function FloatStat({ refEl }: { refEl: React.RefObject<HTMLSpanElement | null> }) {
  // Renders integer/10 for float
  useEffect(() => {
    const el = refEl.current;
    if (!el) return;
    const obs = new MutationObserver(() => {
      const raw = Number(el.textContent?.replace(/,/g, "")) || 0;
      el.dataset.display = (raw / 10).toFixed(1);
    });
    obs.observe(el, { characterData: true, childList: true, subtree: true });
    return () => obs.disconnect();
  }, [refEl]);
  return (
    <span className="inline-block">
      <span ref={refEl} className="hidden">0</span>
      <SyncedDisplay refEl={refEl} />
    </span>
  );
}
function SyncedDisplay({ refEl }: { refEl: React.RefObject<HTMLSpanElement | null> }) {
  const [txt, setTxt] = useState("0.0");
  useEffect(() => {
    const el = refEl.current;
    if (!el) return;
    const upd = () => {
      const raw = Number(el.textContent?.replace(/,/g, "")) || 0;
      setTxt((raw / 10).toFixed(1));
    };
    const obs = new MutationObserver(upd);
    obs.observe(el, { characterData: true, childList: true, subtree: true });
    upd();
    return () => obs.disconnect();
  }, [refEl]);
  return <>{txt}</>;
}
