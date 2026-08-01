import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { ApplicationForm } from "@/components/site/ApplicationForm";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";

const points = [
  {
    label: "Pay",
    title: "Guaranteed £14/hour",
    body: "Paid promptly after every job — no chasing invoices, no waiting weeks.",
  },
  {
    label: "Flexibility",
    title: "Choose your jobs and hours",
    body: "Take the work that fits around your life. School runs, other jobs, quiet weeks — up to you.",
  },
  {
    label: "How it works",
    title: "We handle the admin",
    body: "We find the customers, take the bookings and collect payment. You just turn up and clean.",
  },
  {
    label: "What we look for",
    title: "Reliable, thorough, trustworthy",
    body: "Experience matters more than paperwork. We'll ask for ID and a quick phone chat before your first job.",
  },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Join our team — Cleaning jobs at £14/hour | Clean Space UK" },
      { name: "description", content: "Experienced cleaners wanted in Chester, Ellesmere Port and Cheshire. Guaranteed £14/hour, prompt payment, flexible hours and no admin — apply in a minute." },
      { property: "og:title", content: "Join our team — Clean Space UK" },
      { property: "og:description", content: "Guaranteed £14/hour, flexible hours, we handle the bookings. Cleaners wanted across Cheshire." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="container-page py-12">
          <Reveal><span className="eyebrow">Careers</span></Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] tracking-tight">
              Join Clean Space UK.
              <br />
              <span className="text-gradient italic">Good work, fair pay.</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-muted-foreground">
              We're a growing local cleaning business across Chester, Ellesmere Port and Cheshire,
              looking for reliable, experienced cleaners to join us.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <a href="#apply" className="btn-primary mt-8 inline-flex">Apply now →</a>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.label} delay={80 + i * 60}>
                <div className="surface-card h-full p-6 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.label}</p>
                  <h2 className="mt-3 text-xl tracking-tight sm:text-2xl">{p.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <ApplicationForm />
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
