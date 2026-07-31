import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Regular, Deep, End of Tenancy | Clean Space UK" },
      { name: "description", content: "Regular cleans, deep cleans, end of tenancy, Airbnb turnarounds, offices and estate agent cleans across Cheshire." },
      { property: "og:title", content: "Cleaning services in Cheshire — Clean Space UK" },
      { property: "og:description", content: "From weekly maintenance to full deep cleans. Eco products, pay after clean." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Services,
});

const TABS = [
  {
    id: "regular",
    label: "Regular Clean",
    price: "from £70",
    priceNote: "Weekly, fortnightly & monthly",
    intro: "Enjoy a consistently spotless home without the stress. Perfect for busy professionals, families and anyone who values their free time.",
    body: "Every regular clean uses 100% non-toxic eco-friendly products safe for children, babies, pets and allergy sufferers.",
    includes: ["Kitchen", "Bathrooms", "Bedrooms", "Living areas", "Dusting", "Vacuuming", "Mopping", "Mirrors", "Bins", "Arrival notification", "Same trusted cleaner whenever possible", "Secure payment after completion", "Cash or card accepted"],
  },
  {
    id: "deep",
    label: "Deep Clean",
    price: "from £140",
    priceNote: "One-off service",
    intro: "Our most comprehensive cleaning service. Ideal for seasonal resets, moving home or bringing a property back to its best.",
    body: "Choose a deep clean when it's been 3+ months since your last thorough clean, when you're moving in, or ahead of an event.",
    includes: ["Inside cupboards", "Oven", "Fridge", "Behind appliances", "Grout cleaning", "Limescale removal", "Skirting boards washed", "Window frames", "Light switches", "Door handles", "Wardrobes", "Cobweb removal", "Under furniture", "Deep sanitisation"],
  },
  {
    id: "oneoff",
    label: "One-off Clean",
    price: "from £95",
    priceNote: "Single visit",
    intro: "A single visit whenever life gets busy — before guests arrive, after a party, or simply to reset the house.",
    body: "All the care of a regular clean, with no commitment. Optional extras can be added at booking.",
    includes: ["Kitchen", "Bathrooms", "Bedrooms", "Living areas", "Dusting", "Vacuuming", "Mopping", "Mirrors", "Bins", "Arrival notification", "Optional extras available", "Secure payment after completion"],
  },
  { id: "eot", label: "End of Tenancy", price: "Custom quote", intro: "Get your deposit back. Full property deep clean to letting-agent standard.", body: "Ideal for tenants moving out or landlords preparing for new tenants. Detailed checklist tailored to your inventory.", includes: ["Full property deep clean", "Oven & extractor", "Inside all cupboards", "Limescale removal", "Skirting & frames", "Carpet vacuum & spot treat", "Ready-for-inventory finish"] },
  { id: "commercial", label: "Commercial", price: "Custom quote", intro: "Reliable commercial cleaning that lets your team focus on the work.", body: "Flexible schedules, out-of-hours available. Request a bespoke quote for your space.", includes: ["Reception & shared areas", "Kitchens & breakout", "Bathrooms & sanitisation", "Meeting rooms", "Bins & recycling", "Flexible schedule"] },
  { id: "office", label: "Office Cleaning", price: "Custom quote", intro: "Fresh, presentable workspaces without disrupting your day.", body: "Weekly, fortnightly or daily options. Professionally vetted cleaners, with insurance in place before we start.", includes: ["Desks & surfaces", "Kitchens & appliances", "Bathrooms", "Vacuuming & mopping", "Bin & recycling", "Communal areas"] },
  { id: "estate", label: "Estate Agents", price: "Custom quote", intro: "Property-ready cleans between viewings and completions.", body: "Fast turnaround, letting-agent standard. Perfect for pre-viewings and post-move.", includes: ["Pre-viewing polish", "Post-tenant deep clean", "Photograph-ready finish", "Fast turnaround", "Flexible scheduling"] },
  { id: "holiday", label: "Holiday Lets", price: "Custom quote", intro: "Guest-ready properties every changeover.", body: "Linens, restocking and inspection checklists so every guest arrives to a spotless home.", includes: ["Changeover clean", "Linen change", "Restocking essentials", "Damage report", "Photo confirmation"] },
  { id: "airbnb", label: "Airbnb Turnarounds", price: "Custom quote", intro: "Reliable, quick, five-star finish. Every single stay.", body: "Same-day availability. Automatic re-supplies. Message the moment we're done.", includes: ["Full turnaround clean", "Linen & towel change", "Toiletry restock", "Welcome touches", "Photo report on completion"] },
  { id: "builders", label: "Builders Cleans", price: "Custom quote", intro: "Post-construction cleaning that gets homes move-in ready.", body: "Dust, debris, paint marks and residues — handled thoroughly.", includes: ["Full dust removal", "Paint & residue removal", "Window & frame clean", "Floor deep clean", "Fixture polish"] },
];

function Services() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active)!;

  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="container-page py-10 sm:py-16">
          <Reveal><span className="eyebrow">Services</span></Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] tracking-tight">
              Every kind of clean.
              <br />
              <span className="text-gradient italic">One trusted local team.</span>
            </h1>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active === t.id
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-white hover:border-primary/40"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div key={tab.id} className="animate-rise mt-8 grid gap-6 rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl tracking-tight sm:text-4xl">{tab.label}</h2>
                <span className="rounded-2xl bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
                  {tab.price}
                  {"priceNote" in tab && tab.priceNote ? (
                    <span className="ml-2 font-medium uppercase tracking-wider text-primary/70">{tab.priceNote}</span>
                  ) : null}
                </span>
              </div>
              <p className="mt-4 text-lg text-foreground/85">{tab.intro}</p>
              <p className="mt-3 text-muted-foreground">{tab.body}</p>
              <a href="/#book" className="btn-primary mt-6">
                {tab.price === "Custom quote" ? "Request a custom quote" : "Book this clean"} →
              </a>
            </div>
            <div className="rounded-2xl bg-primary-soft/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Includes</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {tab.includes.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-foreground/85">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/15 text-primary">✓</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
