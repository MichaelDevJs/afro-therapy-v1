import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Applicable Terms",
  description: "Terms for using the Afro Therapy website and, later, third-party tickets.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Applicable terms">
        <p>Short, on purpose. Event terms will be published with ticket sales.</p>
      </PageHero>
      <div className="legal mx-auto max-w-6xl px-5 py-14">
        <h2>The website</h2>
        <p>
          This website presents Afro Therapy, an independent entertainment brand. Copy, dates, venues, prices, attendance
          figures and artist names are confirmed only when the page says they are. A target is not a result. A city and
          a year are not a door time.
        </p>
        <h2>Not healthcare</h2>
        <p>
          “Therapy”, “appointment” and “your doctor sent you here” are playful brand language. Afro Therapy does not
          offer medical advice, diagnosis or treatment.
        </p>
        <h2>Tickets</h2>
        <p>
          This website does not sell tickets, take payment, or issue entry passes. When sales open, Get Tickets sends
          you to the named ticket provider. Their terms cover the purchase. Afro Therapy event terms will be linked from
          the event page at that point.
        </p>
        <h2>Applications</h2>
        <p>
          A form on this site is an enquiry. It is not a booking, a partnership, or a promise of commission, access or
          fees. Those exist only in a written agreement.
        </p>
        <h2>Use of the site</h2>
        <p>
          Do not misuse the forms, attempt to break the site, or scrape it in a way that disrupts it. We may update these
          terms. The current version is the one on this page. See also the <Link href="/privacy">privacy policy</Link> and{" "}
          <Link href="/impressum">Impressum</Link>.
        </p>
      </div>
    </>
  );
}
