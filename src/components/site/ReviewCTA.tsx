import { Reveal } from "./Reveal";

const REVIEW_URL = "https://share.google/9eHCHfOG8S8OXuRwb";

export function ReviewCTA() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[32px] border border-border bg-primary-soft/40 p-8 text-center sm:p-12">
            <div>
              <span className="eyebrow">Feedback</span>
              <h2 className="mt-3 text-[clamp(1.6rem,3.5vw,2.25rem)] tracking-tight">
                Already booked <span className="text-gradient italic">with us?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                If you've had a clean with Clean Space UK, we'd really appreciate a quick Google
                review — it takes less than a minute and helps other local homeowners find us.
              </p>
            </div>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center sm:w-auto"
            >
              Leave us a review
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
