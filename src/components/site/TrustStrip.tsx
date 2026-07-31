const items = [
  "Eco-friendly products",
  "Insurance in place before your first clean",
  "Professionally vetted cleaners",
  "Secure payment after completion",
  "No hidden charges",
  "Same trusted cleaner whenever possible",
  "100% satisfaction guarantee",
  "Local Cheshire business",
  "More free weekends",
];


export function TrustStrip() {
  const row = [...items, ...items];
  return (
    <section aria-label="Trust" className="border-y border-border/60 bg-white/60 py-4 backdrop-blur">
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24"
        />
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap px-6 text-sm font-medium text-foreground/70">
          {row.map((label, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-primary-soft text-primary">
                <Check />
              </span>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
