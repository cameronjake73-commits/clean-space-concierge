import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-gradient-to-b from-transparent to-primary-soft/40">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Clean Space UK" className="h-10 w-auto" width={160} height={40} />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Premium domestic cleaning across Cheshire, Chester and Ellesmere Port. Transparent pricing, eco-friendly products, pay only after you're happy.
            </p>
            <div className="mt-6 flex gap-2">
              {["Instagram", "Facebook", "TikTok"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-foreground/70 transition hover:border-primary hover:text-primary"
                >
                  <span className="text-xs font-semibold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Services" items={[
            { label: "Regular Clean", to: "/services" },
            { label: "Deep Clean", to: "/services" },
            { label: "End of Tenancy", to: "/services" },
            { label: "Commercial", to: "/services" },
            { label: "Airbnb Turnarounds", to: "/services" },
          ]} />

          <FooterCol title="Areas" items={[
            { label: "Chester", to: "/contact" },
            { label: "Cheshire", to: "/contact" },
            { label: "Ellesmere Port", to: "/contact" },
          ]} />

          <FooterCol title="Company" items={[
            { label: "About", to: "/about" },
            { label: "FAQ", to: "/faq" },
            { label: "Contact", to: "/contact" },
            { label: "Terms", to: "/terms" },
            { label: "Privacy", to: "/privacy" },
          ]} />
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Clean Space UK. Registered in England &amp; Wales.
          </p>
          <p className="text-xs text-muted-foreground">
            Handmade in Cheshire · No deposits · Pay after clean
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it.label}>
            <Link to={it.to} className="text-sm text-muted-foreground transition hover:text-primary">
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
