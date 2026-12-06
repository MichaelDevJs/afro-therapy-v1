import BrandApplicationForm from "@/components/BrandApplicationForm";
import BrandDirectory from "@/components/BrandDirectory";
import PageHero from "@/components/PageHero";
import { participationTypes } from "@/lib/brands";

export const metadata = {
  title: "Black owned. Globally recognised.",
  description:
    "Black Business Therapy recognises Black-owned businesses across the diaspora. Physical showcases prioritise Berlin. Digital recognition is open to selected brands.",
  alternates: { canonical: "/brands" },
};

const notes = {
  PHYSICAL_SHOWCASE: "Exhibition space at the festival. The first spots prioritise Berlin-based businesses.",
  DIGITAL_SCREEN: "Selected brands on festival screens. Open to Black-owned brands across the diaspora.",
  COMMERCIAL_PARTNERSHIP: "A working partnership around a festival edition. It is agreed separately and is not a paid sponsorship.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHero kicker="Black Business Therapy" title="Black owned. Globally recognised.">
        <p>
          A permanent Afro Therapy initiative for Black-owned businesses across the diaspora. A place here is
          recognition. It is not a paid sponsorship, and it is not reserved for one festival year.
        </p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ul className="grid gap-8 md:grid-cols-3">
          {participationTypes.map((type) => (
            <li key={type.value} className="border-t border-charcoal/20 pt-4">
              <h2 className="font-display text-4xl leading-none text-plum">{type.label}</h2>
              <p className="mt-3 leading-relaxed">{notes[type.value]}</p>
            </li>
          ))}
        </ul>
        <section className="mt-16">
          <h2 className="font-display text-5xl text-plum">Recognised brands</h2>
          <div className="mt-6">
            <BrandDirectory />
          </div>
        </section>
        <section className="mt-16">
          <h2 className="font-display text-5xl text-plum">Apply</h2>
          <p className="mt-3 max-w-xl">
            Tell us about the business. Physical showcase applications from Berlin are reviewed first. Digital
            recognition is open across the diaspora. Nothing on this form creates a sponsorship.
          </p>
          <div className="mt-6">
            <BrandApplicationForm />
          </div>
        </section>
      </div>
    </>
  );
}
