import { Link } from "@tanstack/react-router";
import { Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";
import { PhoneLink } from "./PhoneLink";
import { PHONE_DISPLAY } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-gradient-to-b from-transparent to-primary-soft/40">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Premium domestic cleaning across Cheshire, Chester and Ellesmere Port. Transparent pricing, eco-friendly products, pay only after you're happy.
            </p>
            <p className="mt-4 text-sm">
              <PhoneLink className="font-semibold text-primary transition hover:opacity-80">
                {PHONE_DISPLAY}
              </PhoneLink>{" "}
              <span className="text-muted-foreground">· WhatsApp us</span>
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href="https://www.instagram.com/cleanspaceuk?igsh=MWQzNW56cDd3MnAwcQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-foreground/70 transition hover:border-primary hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/share/1EiBwN8ZFA/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-foreground/70 transition hover:border-primary hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <FooterCol title="Services" items={[
            { label: "Regular Clean", to: "/services" },
            { label: "One-off Clean", to: "/services" },
            { label: "Deep Clean", to: "/services" },
            { label: "End of Tenancy", to: "/services" },
          ]} />


          <FooterCol title="Areas" items={[
            { label: "Chester", to: "/chester" },
            { label: "Cheshire", to: "/contact" },
            { label: "Ellesmere Port", to: "/ellesmere-port" },
          ]} />


          <FooterCol title="Company" items={[
            { label: "About", to: "/about" },
            { label: "Join our team", to: "/careers" },
            { label: "FAQ", to: "/faq" },
            { label: "Contact", to: "/contact" },
            { label: "Terms", to: "/terms" },
            { label: "Privacy", to: "/privacy" },
          ]} />
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Clean Space UK · Chester, Cheshire &amp; Ellesmere Port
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
