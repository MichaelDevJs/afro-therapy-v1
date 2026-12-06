import Link from "next/link";
import ApplicationForm from "@/components/ApplicationForm";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Partnerships",
  description: "Sponsorship and brand partnerships for Afro Therapy in Germany and Europe.",
  alternates: { canonical: "/partners" },
};

const points = [
  { title: "Germany and Europe", text: "The first flagship is Berlin. The brand is built for the continent." },
  { title: "Global Black sounds", text: "Afrobeats, amapiano, dancehall, afro house, diaspora rap and everything between them." },
  { title: "10,000+ target", text: "The Berlin flagship is planned for more than 10,000 people. That figure is a target, not a past result." },
  { title: "Local artists", text: "Made in Germany sits inside the programme: artists, DJs, dancers and creatives based here." },
  { title: "Creators and dancers", text: "A network of ambassadors, dancers and promoters around the shows." },
  { title: "Brand activation", text: "Cultural and entertainment experiences on site. We will talk about the shape of it with you." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero kicker="Partnerships" title="Become a partner.">
        <p>For brands that want a festival room, not a logo on a software page. Names appear here only after an agreement.</p>
        <p className="mt-4">
          Black-owned businesses looking for a showcase or screen recognition apply through{" "}
          <Link href="/brands" className="underline underline-offset-4">
            Black Business Therapy
          </Link>
          . That programme does not turn a business into a paid sponsor.
        </p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ul className="grid gap-8 md:grid-cols-2">
          {points.map((point) => (
            <li key={point.title} className="border-t border-charcoal/20 pt-4">
              <h2 className="font-display text-4xl text-plum">{point.title}</h2>
              <p className="mt-2 max-w-md leading-relaxed">{point.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <h2 className="font-display text-5xl text-plum">Talk to us</h2>
          <div className="mt-6">
            <ApplicationForm
              roles={[{ value: "SPONSOR", label: "Sponsor or partner" }]}
              submitLabel="Become a partner"
              includeCommunities={false}
            />
          </div>
        </div>
      </div>
    </>
  );
}
