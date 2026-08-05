import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { CALENDLY_URL } from "@/lib/site-config";

const links = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/careers", label: "Join our team" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-3 sm:py-4"
        }`}
      >
        <div className="container-page">
          <div
            className={`glass-card flex items-center justify-between rounded-full px-3 sm:px-4 transition-all duration-500 ${
              scrolled ? "py-1.5 shadow-lift" : "py-2"
            }`}
          >
            <Link to="/" className="flex items-center gap-2 pl-1" onClick={() => setOpen(false)}>
              <Logo size="md" priority />
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition hover:bg-primary-soft hover:text-primary"
                  activeProps={{ className: "text-primary bg-primary-soft" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary hidden text-sm sm:inline-flex">
                Book my clean
              </a>
              <button
                aria-label="Menu"
                onClick={() => setOpen((v) => !v)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white md:hidden"
              >
                <span className="relative block h-3 w-4">
                  <span className={`absolute left-0 top-0 h-0.5 w-4 bg-foreground transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-1.5 h-0.5 w-4 bg-foreground transition ${open ? "opacity-0" : ""}`} />
                  <span className={`absolute left-0 top-3 h-0.5 w-4 bg-foreground transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ backdropFilter: "blur(24px)", background: "oklch(0.99 0.005 260 / 0.9)" }}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-24">
          <nav className="flex flex-col gap-1">
            {links.map((l, i) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: `${100 + i * 60}ms` }}
                className={`rounded-2xl px-4 py-4 text-2xl font-medium text-foreground transition ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary w-full py-4 text-base">
              Book my clean
            </a>
            <p className="text-center text-xs text-muted-foreground">Cheshire · Chester · Ellesmere Port</p>
          </div>
        </div>
      </div>
    </>
  );
}
