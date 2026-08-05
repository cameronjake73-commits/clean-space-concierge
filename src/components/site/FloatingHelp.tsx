import { useEffect, useState } from "react";
import { PhoneLink } from "./PhoneLink";

const CANNED = [
  {
    q: "Regular vs deep?",
    a: "A regular clean maintains the home — kitchen, bathrooms, dust, hoover, mop. A deep clean adds ovens, fridges, inside cupboards, limescale, skirting boards, and behind appliances. If it's been >3 months since a deep clean, start with one.",
  },
  {
    q: "How much will it cost?",
    a: "The Instant Estimate above shows the exact price. No deposit, no hidden fees — that's the total.",
  },
  {
    q: "When are you available?",
    a: "We're now taking bookings across Chester, Cheshire and Ellesmere Port. Pick a date that suits you in our online calendar.",
  },
  {
    q: "What areas do you cover?",
    a: "Chester, Ellesmere Port and the surrounding Cheshire area.",
  },
  {
    q: "How do I pay?",
    a: "Only after your clean is done and you're happy. Cash or card, whichever suits.",
  },
];

export function FloatingHelp() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi 👋 I'm your booking concierge. Pick a question — or just ask." },
  ]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  function ask(q: string, a: string) {
    setMessages((m) => [...m, { role: "user", text: q }]);
    setTimeout(() => setMessages((m) => [...m, { role: "bot", text: a }]), 350);
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open help"
        className="fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-white pl-2 pr-4 py-2 shadow-lift ring-1 ring-border transition hover:-translate-y-0.5 sm:bottom-6"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-sapphire text-primary-foreground">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <span className="hidden text-sm font-semibold text-foreground sm:inline">Need help?</span>
      </button>

      {open && (
        <div className="fixed inset-x-3 bottom-24 z-50 max-w-sm animate-rise rounded-3xl border border-border bg-white shadow-lift sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-96">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Booking concierge</p>
              <p className="text-[11px] text-emerald-600">● Online · replies instantly</p>
            </div>
            <button aria-label="Close" onClick={() => setOpen(false)} className="text-muted-foreground">✕</button>
          </div>
          <div className="max-h-72 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border p-3">
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Quick questions</p>
            <div className="flex flex-wrap gap-1.5">
              {CANNED.map((c) => (
                <button
                  key={c.q}
                  onClick={() => ask(c.q, c.a)}
                  className="rounded-full border border-border bg-white px-2.5 py-1 text-xs text-foreground/80 transition hover:border-primary hover:text-primary"
                >
                  {c.q}
                </button>
              ))}
            </div>
            <a href="https://calendly.com/cleanspaceuk/book" target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full py-2.5 text-sm">
              Book my clean →
            </a>
            <PhoneLink className="mt-2 block text-center text-xs font-semibold text-primary">
              Or message us on WhatsApp
            </PhoneLink>
          </div>
        </div>
      )}
    </>
  );
}
