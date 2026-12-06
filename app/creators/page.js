import ApplicationForm from "@/components/ApplicationForm";
import PageHero from "@/components/PageHero";
import { creatorRoles } from "@/lib/site";

export const metadata = {
  title: "Creators & Dancers",
  description: "The Afro Therapy creator and ambassador programme for influencers, dancers, collectives and promoters.",
  alternates: { canonical: "/creators" },
};

const benefits = [
  "Ticket sales commission, once a programme is open",
  "Festival access",
  "VIP experiences",
  "Complimentary drinks",
  "Creator networking",
  "Content opportunities",
  "Backstage access only where it is approved",
];

export default function CreatorsPage() {
  return (
    <>
      <PageHero kicker="Creators" title="Bring the room with you.">
        <p>
          Influencers with 50,000 or more followers on Instagram or TikTok, dancers, dance collectives, cultural
          ambassadors and promoters.
        </p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl text-plum">What it can include</h2>
          <ul className="mt-6 space-y-3 text-lg">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed">
            There is no creator dashboard and no public commission tracker yet. Applications are read by the team.
          </p>
        </div>
        <div>
          <h2 className="font-display text-5xl text-plum">Apply</h2>
          <div className="mt-6">
            <ApplicationForm roles={creatorRoles} submitLabel="Send application" />
          </div>
        </div>
      </div>
    </>
  );
}
