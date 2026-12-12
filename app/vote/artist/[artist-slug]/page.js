import { notFound } from "next/navigation";
import ArtistCard from "@/components/ArtistCard";
import StoryShare from "@/components/StoryShare";
import VoteForm from "@/components/VoteForm";
import VoteNotice from "@/components/VoteNotice";
import { getCommunity } from "@/lib/communities";
import { getRoadArtist } from "@/lib/road-server";

export async function generateMetadata({ params }) {
  const { "artist-slug": slug } = await params;
  const artist = await getRoadArtist(slug);
  return {
    title: artist ? `Vote for ${artist.name}` : "Vote",
    description: "Share a voting link. A vote does not guarantee that the artist will be booked.",
  };
}

export default async function ArtistVotePage({ params, searchParams }) {
  const { "artist-slug": slug } = await params;
  const query = await searchParams;
  const artist = await getRoadArtist(slug);
  if (!artist) {
    notFound();
  }
  const community = getCommunity(artist.communityId);
  const referralCode = typeof query.ref === "string" ? query.ref : "";

  return (
    <>
      <section className="bg-cream py-16">
        <div className="mx-auto flex justify-center px-5">
          <ArtistCard artist={artist} open={Boolean(artist.open)} voteHref="#vote" />
        </div>
      </section>
      <div id="vote" className="mx-auto grid max-w-6xl gap-14 px-5 py-14 lg:grid-cols-2">
        <div>
          <VoteNotice />
          <div className="mt-8">
            <VoteForm
              artistSlug={artist.slug}
              artistName={artist.name}
              communityId={artist.communityId}
              referralCode={referralCode}
            />
          </div>
        </div>
        <StoryShare artist={artist} communityName={community?.name || artist.communityId} referralCode={referralCode} />
      </div>
    </>
  );
}
