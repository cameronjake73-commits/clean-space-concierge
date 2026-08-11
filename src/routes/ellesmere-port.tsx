import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { Calculator } from "@/components/site/Calculator";
import { TrustBadges } from "@/components/site/TrustBadges";
import { LocalFAQ } from "@/components/site/LocalFAQ";
import { LocationCTA } from "@/components/site/LocationCTA";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";

export const Route = createFileRoute("/ellesmere-port")({
  head: () => ({
    meta: [
      { title: "House Cleaners in Ellesmere Port | Clean Space UK" },
      { name: "description", content: "Local house cleaners in Ellesmere Port. Instant online pricing, no deposit, pay only after your clean. Book in under a minute." },
      { property: "og:title", content: "House Cleaners in Ellesmere Port | Clean Space UK" },
      { property: "og:description", content: "Instant online pricing, no deposit, pay only after your clean. Local cleaners serving Ellesmere Port." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://clean-space-concierge.lovable.app/ellesmere-port" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://clean-space-concierge.lovable.app/ellesmere-port" }],
  }),
  component: EllesmerePortPage,
});

function EllesmerePortPage() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="pb-6">
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal><span className="eyebrow">Ellesmere Port</span></Reveal>
              <Reveal delay={80}>
                <h1 className="mt-4 text-[clamp(2.2rem,6vw,3.75rem)] tracking-tight">
                  House Cleaners in <span className="text-gradient italic">Ellesmere Port</span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
                  Local, reliable cleaners serving Ellesmere Port — transparent pricing, no deposit,
                  book online in minutes.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
                  Clean Space UK is a Cheshire-based cleaning company serving Ellesmere Port,
                  including Great Sutton, Little Sutton, Whitby, Overpool and Wolverham. As a local
                  business based in Ellesmere Port, we understand the area and are committed to
                  being the reliable, transparent cleaning option that's been missing here. Get an
                  instant price and book online — no deposit, no waiting on a callback.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <Calculator />

        <TrustBadges
          heading={<>Why Ellesmere Port homeowners <span className="text-gradient italic">choose Clean Space UK.</span></>}
          intro="A new Cheshire business with old-fashioned standards — every part of booking us is designed to feel safe, clear and easy."
        />

        <LocalFAQ
          title="Cleaning in Ellesmere Port — your questions"
          items={[
            { q: "Do you cover all of Ellesmere Port?", a: "Yes, across Ellesmere Port and the surrounding areas. Message us on WhatsApp to confirm your street." },
            { q: "Are you actually based near Ellesmere Port?", a: "Yes, Clean Space UK is based in Ellesmere Port, so we know the area well." },
            { q: "How much does a clean cost?", a: "Regular cleans start from £70 — use the calculator above for your exact price." },
          ]}
        />

        <LocationCTA heading="Ready to book your Ellesmere Port clean?" />
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
