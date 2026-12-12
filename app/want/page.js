import PageHero from "@/components/PageHero";
import CityAskForm from "@/components/CityAskForm";

export const metadata = {
  title: "Ask for an artist",
  description: "Search Spotify, say where you are, and why you want to see an artist. We review each ask before anyone appears on the lineup.",
  alternates: { canonical: "/want" },
};

export default function WantPage() {
  return (
    <>
      <PageHero kicker="Your city" title="Ask for an artist">
        <p>Search Spotify, then tell us your location, country, and why you want to see them. We review each ask and decide if they appear on the lineup.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <CityAskForm />
      </div>
    </>
  );
}
