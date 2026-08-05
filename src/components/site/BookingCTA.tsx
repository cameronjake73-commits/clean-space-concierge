import { Reveal } from "./Reveal";
import { CALENDLY_URL } from "@/lib/site-config";
import { PhoneLink } from "./PhoneLink";

export function BookingCTA() {
  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-[32px] border border-border bg-white p-8 text-center shadow-lift sm:p-14">
            <span className="eyebrow">Book</span>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] tracking-tight">
              Book your clean.
              <br />
              <span className="text-gradient italic">It really is this simple.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-muted-foreground">
              Pick a date and time that suits you in our online calendar. No deposit, no card
              details — you pay once the clean is done and you're happy.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center sm:w-auto"
              >
                Book my clean →
              </a>
              <PhoneLink className="btn-ghost w-full justify-center sm:w-auto">
                Message us on WhatsApp
              </PhoneLink>
            </div>

            <ul className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2 text-left text-sm text-foreground/85 sm:grid-cols-3">
              {["No deposit", "No hidden fees", "Eco products", "Pay after your clean", "Same trusted cleaner where possible", "Local Cheshire team"].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">✓</span>
                  <span className="min-w-0">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
