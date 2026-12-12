import Link from "next/link";
import { notFound } from "next/navigation";
import NominationForm from "@/components/NominationForm";
import PageHero from "@/components/PageHero";
import VoteNotice from "@/components/VoteNotice";
import { getCommunity } from "@/lib/communities";
import { getRoadArtists } from "@/lib/road-server";

export async function generateMetadata({ params }) {
  const { "therapy-slug": slug } = await params;
  const community = getCommunity(slug);
  return {
    title: community ? `Vote · ${community.name}` : "Vote",
    description: "Vote within one XFRORAVE community. A vote does not guarantee a booking.",
  };
}

export default async function TherapyVotePage({ params }) {
  const { "therapy-slug": slug } = await params;
  const community = getCommunity(slug);
  if (!community) {
    notFound();
  }
  const artists = await getRoadArtists(community.id);

  return (
    <>
      <PageHero kicker="One vote in this community" title={community.name}>
        <p>{community.sounds}</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <VoteNotice />
          <ul className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {artists.length === 0 ? <li className="py-4">No published artists in this community yet.</li> : null}
            {artists.map((artist) => (
              <li key={artist.slug}>
                <Link href={`/vote/artist/${artist.slug}`} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-display text-4xl">{artist.name}</span>
                  <span className="text-sm">{artist.votes} votes</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-5xl text-plum">Missing someone?</h2>
          <div className="mt-6">
            <NominationForm communityId={community.id} />
          </div>
        </div>
      </div>
    </>
  );
}
