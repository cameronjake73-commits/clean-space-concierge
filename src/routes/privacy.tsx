import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Clean Space UK" },
      { name: "description", content: "How Clean Space UK collects, uses and protects your personal data under UK GDPR." },
      { property: "og:title", content: "Privacy Policy — Clean Space UK" },
      { property: "og:description", content: "Your data, respected. Full UK GDPR compliance." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Privacy,
});

const S: [string, string][] = [
  ["Who we are", "Clean Space UK is a domestic cleaning business operating across Cheshire, Chester and Ellesmere Port. Contact us at hello@cleanspace.uk with any privacy question."],
  ["What we collect", "Only what we need to serve you: your name, phone number, address/postcode, notes about your property, and payment records after a clean. No card details are stored."],
  ["Why we collect it", "To confirm and deliver bookings, dispatch the right cleaner, message on arrival, and keep an accurate record of completed jobs and payments."],
  ["Lawful basis", "We rely on 'legitimate interest' for booking delivery and 'contract' for fulfilling agreed cleans. Marketing (if any) relies on 'consent' which you can withdraw anytime."],
  ["Sharing", "We do not sell or share your data with third parties for marketing. We may share necessary details with the assigned cleaner and with card-processor Stripe/SumUp when you choose to pay by card."],
  ["Storage & retention", "Booking records are kept for 6 years for accounting/tax purposes as required by HMRC. Contact us to delete anything not legally required."],
  ["Your rights", "Under UK GDPR you have the right to access, correct, delete or export your data, and to object to processing. Email hello@cleanspace.uk and we'll respond within 30 days."],
  ["Cookies", "This website uses only essential cookies required for it to function. No third-party tracking cookies are set."],
  ["Complaints", "You can complain to the ICO at ico.org.uk if you're unhappy with how we've handled your data — though we hope you'll speak to us first."],
];

function Privacy() {
  return (
    <>
      <Nav />
      <main className="pt-28">
        <section className="container-page py-14">
          <h1 className="text-4xl tracking-tight sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {S.map(([t, b]) => (
              <div key={t} className="surface-card p-6">
                <h2 className="text-lg font-semibold text-foreground">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
