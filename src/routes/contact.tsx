import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AreaMap } from "@/components/site/AreaMap";
import { BookingSection } from "@/components/site/BookingSection";
import { Reveal } from "@/components/site/Reveal";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";
import { PhoneLink } from "@/components/site/PhoneLink";
import { PHONE_DISPLAY } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Get in touch | Clean Space UK" },
      { name: "description", content: "Text, call or book online. Cleaning across Cheshire, Chester and Ellesmere Port. Reply within the hour, weekdays 8am–7pm." },
      { property: "og:title", content: "Contact Clean Space UK" },
      { property: "og:description", content: "Real people. Real quick replies. Cheshire cleaning done right." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="container-page py-12">
          <Reveal><span className="eyebrow">Contact</span></Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] tracking-tight">
              Real people.
              <br />
              <span className="text-gradient italic">Very quick replies.</span>
            </h1>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: "WhatsApp", value: PHONE_DISPLAY, whatsapp: true },
              { label: "Email", value: "hello@cleanspace.uk", href: "mailto:hello@cleanspace.uk" },
              { label: "Hours", value: "Mon–Sat · 8am–7pm" },
            ].map((c) => (
              <div key={c.label} className="surface-card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
                {"whatsapp" in c && c.whatsapp ? (
                  <PhoneLink className="mt-2 block text-xl font-semibold text-primary">{c.value}</PhoneLink>
                ) : "href" in c && c.href ? (
                  <a href={c.href} className="mt-2 block text-xl font-semibold text-primary">{c.value}</a>
                ) : (
                  <p className="mt-2 text-xl font-semibold text-foreground">{c.value}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <AreaMap />
        <BookingSection />
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
