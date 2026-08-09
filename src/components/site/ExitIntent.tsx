import { useEffect, useState } from "react";

export function ExitIntent() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    let armed = false;
    const arm = setTimeout(() => (armed = true), 10000);

    const onLeave = (e: MouseEvent) => {
      if (!armed || e.clientY > 0) return;
      setShow(true);
      setDismissed(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      clearTimeout(arm);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [dismissed]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-navy/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-white p-8 text-center shadow-lift animate-rise">
        <button
          aria-label="Close"
          onClick={() => setShow(false)}
          className="absolute right-4 top-4 text-muted-foreground"
        >
          ✕
        </button>
        <span className="eyebrow">Before you go… 💙</span>
        <h3 className="mt-4 text-3xl leading-tight tracking-tight">
          Need a cleaner <span className="text-gradient italic">without the hassle?</span>
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          Get your price and book your clean online in minutes. No deposit — you pay after your
          clean.
        </p>
        <a href="#calculator" onClick={() => setShow(false)} className="btn-primary mt-6 w-full justify-center">
          Get my price →
        </a>
        <button onClick={() => setShow(false)} className="mt-3 text-xs text-muted-foreground underline">
          No thanks
        </button>
      </div>
    </div>
  );
}
