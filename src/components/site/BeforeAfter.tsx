import { useRef, useState, useEffect } from "react";
import { Reveal } from "./Reveal";
import beforeKitchen from "@/assets/before-kitchen.jpg";
import afterKitchen from "@/assets/after-kitchen.jpg";
import beforeBath from "@/assets/before-bathroom.jpg";
import afterBath from "@/assets/after-bathroom.jpg";
import beforeLiving from "@/assets/before-living.jpg";
import afterLiving from "@/assets/after-living.jpg";
import beforeBedroom from "@/assets/before-bedroom.jpg";
import afterBedroom from "@/assets/after-bedroom.jpg";

const GALLERY = [
  { key: "kitchen", label: "Kitchen", before: beforeKitchen, after: afterKitchen },
  { key: "bath", label: "Bathroom", before: beforeBath, after: afterBath },
  { key: "living", label: "Living room", before: beforeLiving, after: afterLiving },
  { key: "bedroom", label: "Bedroom", before: beforeBedroom, after: afterBedroom },
];

export function BeforeAfter() {
  const [active, setActive] = useState(0);
  const item = GALLERY[active];

  return (
    <section id="before-after" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Before &amp; after</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              The difference,
              <span className="text-gradient italic"> in one slide.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Drag the handle. Illustrative examples of the standard we clean to — not customer photographs.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mx-auto mt-10 max-w-5xl">
            <Slider key={item.key} before={item.before} after={item.after} />
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {GALLERY.map((g, i) => (
                <button
                  key={g.key}
                  onClick={() => setActive(i)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    active === i
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-white text-foreground hover:border-primary/40"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Slider({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const move = (clientX: number) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      setPos(Math.max(0, Math.min(100, x)));
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      move(e.clientX);
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl border border-border shadow-lift sm:aspect-[16/10]"
      onPointerDown={(e) => {
        dragging.current = true;
        const rect = ref.current!.getBoundingClientRect();
        setPos(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
      }}
    >
      <img src={after} alt="After cleaning" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt="Before cleaning" className="h-full w-full object-cover" loading="lazy" />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">
        After
      </span>

      {/* Handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l-2 border-white/90 shadow-glow" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-white text-primary shadow-lift">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
