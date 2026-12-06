import ApplicationForm from "@/components/ApplicationForm";
import PageHero from "@/components/PageHero";
import { talentRoles } from "@/lib/site";

export const metadata = {
  title: "Artists & DJs",
  description: "Artists, DJs, dancers, photographers and videographers for Afro Therapy.",
  alternates: { canonical: "/talent" },
};

export default function TalentPage() {
  return (
    <>
      <PageHero kicker="Talent" title="Play the stage. Shoot the day.">
        <p>Artists, DJs, dancers, photographers and videographers. Bookings are confirmed only when both sides say so.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-5xl text-plum">Apply</h2>
        <div className="mt-6">
          <ApplicationForm roles={talentRoles} submitLabel="Send application" />
        </div>
      </div>
    </>
  );
}
