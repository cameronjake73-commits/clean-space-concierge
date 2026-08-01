import { useState } from "react";
import { Reveal } from "./Reveal";

export const FAQS = [
  { q: "How much does house cleaning cost?", a: "Regular cleans start at £70 for a 1-bed, 1-bath home. Use the instant calculator above for an exact quote — the price you see is the price you pay." },
  { q: "Do I need to be home?", a: "No. Most of our regulars leave a key or lockbox. We'll send a message on arrival so you always know when we're there." },
  { q: "Can I leave a key?", a: "Yes. Many customers do. We store keys securely and tag them without any address information for safety." },
  { q: "What if I'm unhappy?", a: "Tell us within 24 hours and we'll return to make it right at no charge. Our satisfaction guarantee is why you only pay after the clean." },
  { q: "Do you bring products?", a: "Yes — everything included in the price. All eco-friendly, non-toxic and safe for kids, pets and allergy sufferers." },
  { q: "Are your products eco-friendly?", a: "100%. We use non-toxic, plant-based products that clean brilliantly without harsh chemical smells." },
  { q: "Can I pay cash?", a: "Yes. Cash or card, always after the clean is finished. No deposits, ever." },
  { q: "Can I pay by card?", a: "Yes — your cleaner brings a card reader. Contactless too." },
  { q: "Do I pay before the clean?", a: "Never. You pay only when you're happy with the finished job." },
  { q: "How long does a clean take?", a: "A regular 2-bed takes about 2-3 hours. Deep cleans take longer — the calculator shows an estimate per property." },
  { q: "Can I book weekly?", a: "Absolutely — weekly, fortnightly and monthly are all available, and you keep the same trusted cleaner whenever possible." },
  { q: "Can I change dates?", a: "Yes, easily. Just give us 24 hours' notice by text and we'll shuffle you." },
  { q: "Do you clean ovens?", a: "Yes, as part of every deep clean. Available as an add-on to a regular clean." },
  { q: "Do you clean inside fridges?", a: "Included in every deep clean. Just empty perishables beforehand." },
  { q: "Do you clean offices?", a: "Yes — request a custom quote for offices, estate agents and commercial spaces." },
  { q: "Do you clean holiday lets?", a: "Yes — changeover cleans for holiday lets are available on request. Get in touch with your dates and we will quote." },
  { q: "Do you clean estate agent properties?", a: "Yes — end-of-tenancy and pre-viewing cleans across Cheshire." },
  { q: "What areas do you cover?", a: "Chester, Ellesmere Port and the surrounding Cheshire area. Not sure? Ask." },
  { q: "Can I request the same cleaner?", a: "Yes — we try our hardest to give every regular the same trusted cleaner." },
  { q: "What happens after I book?", a: "You'll get a confirmation text with your booking details and arrival window. On the day, we message on arrival and leave once you're happy." },
];

export function FAQ({ limit }: { limit?: number }) {
  const list = limit ? FAQS.slice(0, limit) : FAQS;
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><span className="eyebrow">Questions</span></Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Everything you were <span className="text-gradient italic">about to ask.</span>
            </h2>
          </Reveal>
        </div>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
          {list.map((f, i) => (
            <FAQRow key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
        {limit && limit < FAQS.length && (
          <p className="mt-6 text-center">
            <a href="/faq" className="text-sm font-semibold text-primary">See all questions →</a>
          </p>
        )}
      </div>
    </section>
  );
}

function FAQRow({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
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
