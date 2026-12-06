import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Business enquiries for Afro Therapy: bookings, partnerships, press and production.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title="Write to the desk.">
        <p>
          General, bookings, talent, creators, sponsorship, production and press. Or email{" "}
          <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ContactForm />
      </div>
    </>
  );
}
