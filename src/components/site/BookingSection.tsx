import { useState } from "react";
import { Reveal } from "./Reveal";

export function BookingSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", postcode: "", when: "", notes: "" });

  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Reveal><span className="eyebrow">Book</span></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
                Book your clean.
                <br />
                <span className="text-gradient italic">It really is this simple.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-md text-muted-foreground">
                Five short fields and you're done — then it's more free weekends and coming home to a
                spotless house. We'll text you back within the hour to confirm a time and cleaner, and
                you don't pay a penny until the job is done and you're happy.
              </p>
            </Reveal>
            <Reveal delay={170}>
              <ol className="mt-8 space-y-0">
                {[
                  "Choose service",
                  "Property details",
                  "Frequency",
                  "Optional extras",
                  "Choose date",
                  "Confirmation",
                ].map((s, i, arr) => (
                  <li key={s} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <div className="flex flex-col items-center">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary">
                        {i + 1}
                      </span>
                      {i < arr.length - 1 && <span className="w-px flex-1 bg-border" />}
                    </div>
                    <span className={`min-w-0 text-sm text-foreground/85 ${i < arr.length - 1 ? "pb-4" : ""}`}>{s}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-foreground/85">
                {["No deposit", "No hidden fees", "Eco products", "Same trusted cleaner", "Vetted cleaners", "Local team"].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">✓</span>
                    <span className="min-w-0">{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>


          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-3xl border border-border bg-white p-6 shadow-lift sm:p-8"
            >
              {sent ? (
                <div className="animate-rise text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </div>
                  <h3 className="mt-4 text-2xl tracking-tight">Request received</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We'll text {form.phone || "you"} within the hour to confirm.
                    Remember — no payment needed until we're finished.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label="Your name" placeholder="Alex Morgan" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} required />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Mobile" placeholder="07…" value={form.phone} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} required type="tel" />
                    <Field label="Postcode" placeholder="CH1 …" value={form.postcode} onChange={(v) => setForm((f) => ({ ...f, postcode: v }))} required />
                  </div>
                  <Field label="Preferred day" placeholder="e.g. Wednesday mornings" value={form.when} onChange={(v) => setForm((f) => ({ ...f, when: v }))} />
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes (optional)</label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      placeholder="Anything we should know — pets, parking, key safe…"
                      className="w-full resize-none rounded-2xl border border-border bg-white p-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">Send booking request →</button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    No payment now. Card details never asked for. Just a friendly text back.
                  </p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, value, onChange, placeholder, required, type = "text",
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean; type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </div>
  );
}
