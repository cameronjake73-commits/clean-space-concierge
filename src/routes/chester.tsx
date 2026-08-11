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

export const Route = createFileRoute("/chester")({
  head: () => ({
    meta: [
      { title: "House Cleaners in Chester | Clean Space UK" },
      { name: "description", content: "Trusted local house cleaners in Chester. Instant online pricing, no deposit, pay only after your clean. Book in under a minute." },
      { property: "og:title", content: "House Cleaners in Chester | Clean Space UK" },
      { property: "og:description", content: "Instant online pricing, no deposit, pay only after your clean. Covering Chester and surrounding areas." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://clean-space-concierge.lovable.app/chester" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://clean-space-concierge.lovable.app/chester" }],
  }),
  component: ChesterPage,
});

function ChesterPage() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="pb-6">
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal><span className="eyebrow">Chester</span></Reveal>
              <Reveal delay={80}>
                <h1 className="mt-4 text-[clamp(2.2rem,6vw,3.75rem)] tracking-tight">
                  House Cleaners in <span className="text-gradient italic">Chester</span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
                  Reliable, friendly cleaners covering Chester and the surrounding areas — with
                  transparent pricing and no deposit.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
                  Clean Space UK provides professional home cleaning across Chester, including
                  Hoole, Boughton, Vicars Cross, Upton, Blacon and Christleton. Whether you need a
                  regular weekly clean, a one-off tidy-up, or a full deep clean, get an instant,
                  transparent price in under a minute — no phone calls, no waiting for a quote, and
                  nothing to pay until you're happy with the result.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <Calculator />

        <TrustBadges
          heading={<>Why Chester homeowners <span className="text-gradient italic">choose Clean Space UK.</span></>}
          intro="A new Cheshire business with old-fashioned standards — every part of booking us is designed to feel safe, clear and easy."
        />

        <LocalFAQ
          title="Cleaning in Chester — your questions"
          items={[
            { q: "Do you cover all of Chester?", a: "Yes, including the city centre and surrounding residential areas. If you're not sure we cover your street, message us on WhatsApp and we'll confirm." },
            { q: "How much does a clean cost in Chester?", a: "Regular cleans start from £70. Use the calculator above for an exact price based on your home." },
            { q: "How quickly can I get booked in?", a: "We're taking bookings now — open our online calendar to see the next available dates and pick a time that suits you." },
          ]}
        />

        <LocationCTA heading="Ready to book your Chester clean?" />
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
