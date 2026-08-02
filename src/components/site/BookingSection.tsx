import { useState } from "react";
import { Reveal } from "./Reveal";
import { enquirySchema, fieldErrors } from "@/lib/forms";
import { sendEnquiry } from "@/lib/forms.functions";

const EMPTY = { name: "", email: "", phone: "", address: "", service: "", when: "", message: "" };

export function BookingSection() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState(EMPTY);

  const set = (k: keyof typeof EMPTY) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: "" } : e));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setBusy(true);
    setErrors({});
    try {
      await sendEnquiry({ data: parsed.data });
      setSent(true);
    } catch {
      setErrors({ form: "Sorry — we couldn't send that just now. Please try again or message us on WhatsApp." });
    } finally {
      setBusy(false);
    }
  }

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
                A few short fields and you're done — then it's more free weekends and coming home to a
                spotless house. We'll be in touch to confirm a time, and you don't pay a penny until the
                job is done and you're happy.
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
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-border bg-white p-6 shadow-lift sm:p-8"
            >
              {sent ? (
                <div className="animate-rise text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </div>
                  <h3 className="mt-4 text-2xl tracking-tight">Enquiry received</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you! We've received your enquiry and will be in touch shortly.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label="Your name" placeholder="Alex Morgan" value={form.name} onChange={set("name")} error={errors.name} maxLength={100} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" placeholder="you@email.com" type="email" value={form.email} onChange={set("email")} error={errors.email} maxLength={255} />
                    <Field label="Mobile" placeholder="07…" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} maxLength={20} />
                  </div>
                  <Field label="Property address (optional)" placeholder="12 Watergate St, Chester CH1…" value={form.address} onChange={set("address")} error={errors.address} maxLength={200} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Service requested</label>
                      <select
                        value={form.service}
                        onChange={(e) => set("service")(e.target.value)}
                        className="w-full appearance-none rounded-full border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                      >
                        <option value="">Not sure yet</option>
                        <option>Regular clean</option>
                        <option>One-off clean</option>
                        <option>Deep clean</option>
                        <option>End of tenancy</option>
                      </select>
                    </div>
                    <Field label="Preferred day" placeholder="e.g. Wednesday mornings" value={form.when} onChange={set("when")} error={errors.when} maxLength={120} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message (optional)</label>
                    <textarea
                      rows={3}
                      maxLength={1500}
                      value={form.message}
                      onChange={(e) => set("message")(e.target.value)}
                      placeholder="Anything we should know — pets, parking, key safe…"
                      className="w-full resize-none rounded-2xl border border-border bg-white p-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                  {errors.form && (
                    <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</p>
                  )}
                  <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-70">
                    {busy ? "Sending…" : "Send booking request →"}
                  </button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    No payment now. Card details never asked for. Just a friendly reply back.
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
  label, value, onChange, placeholder, type = "text", error, maxLength,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; error?: string; maxLength?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`w-full rounded-full border bg-white px-4 py-3 text-sm outline-none transition focus:ring-4 ${
          error ? "border-red-400 focus:border-red-400 focus:ring-red-100" : "border-border focus:border-primary focus:ring-primary/10"
        }`}
      />
      {error && <p className="mt-1.5 pl-4 text-xs text-red-600">{error}</p>}
    </div>
  );
}
