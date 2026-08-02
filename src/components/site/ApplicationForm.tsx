import { useState } from "react";
import { Reveal } from "./Reveal";
import { applicationSchema, fieldErrors } from "@/lib/forms";
import { sendApplication } from "@/lib/forms.functions";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  area: "",
  experience: "",
  availability: "",
  drivingLicence: "",
  ownVehicle: "",
  notes: "",
};

export function ApplicationForm() {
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
    const parsed = applicationSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setBusy(true);
    setErrors({});
    try {
      await sendApplication({ data: parsed.data });
      setSent(true);
    } catch {
      setErrors({ form: "Sorry — we couldn't send that just now. Please try again or message us on WhatsApp." });
    } finally {
      setBusy(false);
    }
  }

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
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-border bg-white p-6 shadow-lift sm:p-8"
            >
              {sent ? (
                <div className="animate-rise text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </div>
                  <h3 className="mt-4 text-2xl tracking-tight">Application received</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you for applying to Clean Space. We'll review your application and contact you
                    if you're shortlisted.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label="Full name" placeholder="Alex Morgan" value={form.name} onChange={set("name")} error={errors.name} maxLength={100} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" placeholder="you@email.com" type="email" value={form.email} onChange={set("email")} error={errors.email} maxLength={255} />
                    <Field label="Phone number" placeholder="07…" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} maxLength={20} />
                  </div>
                  <Field label="Location / area" placeholder="e.g. Chester" value={form.area} onChange={set("area")} error={errors.area} maxLength={100} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Select label="Driving licence" value={form.drivingLicence} onChange={set("drivingLicence")} />
                    <Select label="Own vehicle" value={form.ownVehicle} onChange={set("ownVehicle")} />
                  </div>
                  <TextArea
                    label="Cleaning experience"
                    rows={3}
                    maxLength={1000}
                    value={form.experience}
                    onChange={set("experience")}
                    error={errors.experience}
                    placeholder="Where you've cleaned before, how long, domestic or commercial…"
                  />
                  <TextArea
                    label="Availability"
                    rows={2}
                    maxLength={500}
                    value={form.availability}
                    onChange={set("availability")}
                    error={errors.availability}
                    placeholder="e.g. weekday mornings, 3 days a week"
                  />
                  <TextArea
                    label="Anything else (optional)"
                    rows={2}
                    maxLength={1000}
                    value={form.notes}
                    onChange={set("notes")}
                    error={errors.notes}
                    placeholder="References, certificates, anything you'd like us to know"
                  />
                  {errors.form && (
                    <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</p>
                  )}
                  <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-70">
                    {busy ? "Sending…" : "Send application →"}
                  </button>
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
  label, value, onChange, placeholder, type = "text", error, maxLength,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; error?: string; maxLength?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        maxLength={maxLength}
        value={value}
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

function TextArea({
  label, value, onChange, placeholder, rows, error, maxLength,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows: number; error?: string; maxLength?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <textarea
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`w-full resize-none rounded-2xl border bg-white p-3 text-sm outline-none transition focus:ring-4 ${
          error ? "border-red-400 focus:border-red-400 focus:ring-red-100" : "border-border focus:border-primary focus:ring-primary/10"
        }`}
      />
      {error && <p className="mt-1.5 pl-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Select({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-full border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        <option value="">Prefer not to say</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </div>
  );
}
