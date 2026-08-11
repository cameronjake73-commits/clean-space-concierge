import { useState } from "react";
import { Reveal } from "./Reveal";

export function LocalFAQ({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Questions</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">{title}</h2>
          </Reveal>
        </div>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
          {items.map((f, i) => (
            <Row key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-7"
      >
        <span className="text-base font-medium text-foreground sm:text-lg">{q}</span>
        <span className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border transition ${open ? "rotate-45 bg-primary text-primary-foreground" : "text-foreground"}`}>+</span>
      </button>
      <div
        className="grid overflow-hidden px-5 transition-[grid-template-rows] duration-500 ease-out sm:px-7"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-10 text-sm text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  );
}
