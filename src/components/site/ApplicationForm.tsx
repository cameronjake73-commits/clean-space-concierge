import { useState } from "react";
import { Reveal } from "./Reveal";

export function ApplicationForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", area: "", experience: "", availability: "", phone: "" });

  return (
    <section id="apply" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Reveal><span className="eyebrow">Apply</span></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
                Apply now.
                <br />
                <span className="text-gradient italic">Takes about a minute.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-md text-muted-foreground">
                Tell us a little about you and we'll be in touch for a quick phone chat. We'll ask to
                see ID before your first job — nothing else complicated.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-8 grid grid-cols-1 gap-2 text-sm text-foreground/85 sm:grid-cols-2">
                {["£14/hour guaranteed", "Paid promptly", "Choose your hours", "Work near you", "No admin", "Local team"].map((t) => (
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
                  <h3 className="mt-4 text-2xl tracking-tight">Application received</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thanks {form.name || "for applying"} — we'll text {form.phone || "you"} to arrange a
                    quick phone chat.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label="Your name" placeholder="Alex Morgan" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} required maxLength={100} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Area" placeholder="e.g. Chester" value={form.area} onChange={(v) => setForm((f) => ({ ...f, area: v }))} required maxLength={100} />
                    <Field label="Phone number" placeholder="07…" value={form.phone} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} required type="tel" maxLength={20} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cleaning experience</label>
                    <textarea
                      rows={3}
                      required
                      maxLength={600}
                      value={form.experience}
                      onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))}
                      placeholder="Where you've cleaned before, how long, domestic or commercial…"
                      className="w-full resize-none rounded-2xl border border-border bg-white p-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Availability</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={400}
                      value={form.availability}
                      onChange={(e) => setForm((f) => ({ ...f, availability: e.target.value }))}
                      placeholder="e.g. weekday mornings, 3 days a week"
                      className="w-full resize-none rounded-2xl border border-border bg-white p-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">Send application →</button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    We'll only use your details to contact you about cleaning work.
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
  label, value, onChange, placeholder, required, type = "text", maxLength,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean; type?: string; maxLength?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </div>
  );
}
