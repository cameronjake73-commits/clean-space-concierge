import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FAQ } from "@/components/site/FAQ";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Everything to know before you book | Clean Space UK" },
      { name: "description", content: "Prices, payment, keys, eco products, cancellations, areas covered and more — 20+ clear answers about our Cheshire cleaning service." },
      { property: "og:title", content: "FAQ — Clean Space UK" },
      { property: "og:description", content: "Straight answers about cleans, pricing and booking." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <>
      <Nav />
      <main className="pt-24"><FAQ /></main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  ),
});
