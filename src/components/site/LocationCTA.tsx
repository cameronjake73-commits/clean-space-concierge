import { Reveal } from "./Reveal";
import { CALENDLY_URL } from "@/lib/site-config";
import { PhoneLink } from "./PhoneLink";

export function LocationCTA({ heading }: { heading: string }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-[32px] border border-border bg-white p-8 text-center shadow-lift sm:p-14">
            <span className="eyebrow">Book</span>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3rem)] tracking-tight">{heading}</h2>
            <p className="mx-auto mt-5 max-w-md text-muted-foreground">
              Pick a date and time that suits you in our online calendar. No deposit — you pay once
              the clean is done and you're happy.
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
