import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { StickyCTA } from "@/components/site/StickyCTA";
import { FloatingHelp } from "@/components/site/FloatingHelp";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — A small Cheshire cleaning company done right | Clean Space UK" },
      { name: "description", content: "Clean Space UK was built to make booking simple, pricing honest and cleaning kinder — for people, pets and planet." },
      { property: "og:title", content: "About Clean Space UK" },
      { property: "og:description", content: "Transparent pricing, friendly cleaners, eco products, and no deposit. Ever." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="container-page py-14 sm:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <Reveal><span className="eyebrow">Our story</span></Reveal>
              <Reveal delay={80}>
                <h1 className="mt-4 text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] tracking-tight">
                  Built in Cheshire.
                  <br />
                  <span className="text-gradient italic">For homes in Cheshire.</span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
                  <p>
                    Clean Space UK was created because I grew up in Cheshire and wanted to build
                    a cleaning service that people could genuinely rely on.
                  </p>
                  <p>
                    Too many companies make booking difficult, pricing confusing and customer
                    service frustrating. I wanted to create something simple.
                  </p>
                  <p>
                    Transparent pricing. Friendly cleaners. Eco-friendly products. Payment only
                    after you're happy.
                  </p>
                  <p>
                    We're proud to serve homes throughout Cheshire with a modern approach to
                    cleaning that puts customers first.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={220}>
                <a href="https://calendly.com/cleanspaceuk/book" target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Book your first clean →</a>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <div className="relative">
                <img
                  src={about}
                  alt="Cleaner at work in a bright Cheshire home"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
                  loading="lazy"
                  width={1400} height={1200}
                />
                <div className="glass-card absolute -bottom-6 -left-4 rounded-2xl px-4 py-3 shadow-lift sm:-left-6">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Local since</p>
                  <p className="text-sm font-semibold text-foreground">Made in Cheshire</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingHelp />
      <StickyCTA />
    </>
  );
}
