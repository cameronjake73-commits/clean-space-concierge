import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Calculator } from "@/components/site/Calculator";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Comparison } from "@/components/site/Comparison";
import { Checklist } from "@/components/site/Checklist";
import { Loyalty } from "@/components/site/Loyalty";
import { EcoSection } from "@/components/site/EcoSection";
import { Timeline } from "@/components/site/Timeline";
import { AreaMap } from "@/components/site/AreaMap";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { BookingSection } from "@/components/site/BookingSection";
import { FloatingHelp } from "@/components/site/FloatingHelp";
import { StickyCTA } from "@/components/site/StickyCTA";
import { ExitIntent } from "@/components/site/ExitIntent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clean Space UK — Premium home cleaning in Cheshire" },
      { name: "description", content: "Reliable local cleaners across Cheshire, Chester and Ellesmere Port. Transparent pricing, eco-friendly products, no deposit, pay only after you're happy." },
      { property: "og:title", content: "Clean Space UK — Premium home cleaning in Cheshire" },
      { property: "og:description", content: "Book online in seconds. No deposit. Eco products. Pay only after your clean." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Calculator />
        <BeforeAfter />
        <Comparison />
        <Checklist />
        <Loyalty />
        <EcoSection />
        <Timeline />
        <AreaMap />
        <Stats />
        <Testimonials />
        <FAQ limit={8} />
        <BookingSection />
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
      <ExitIntent />
    </>
  );
}
