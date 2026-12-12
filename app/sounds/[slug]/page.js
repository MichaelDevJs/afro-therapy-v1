import { notFound } from "next/navigation";
import CommunityProfile from "@/components/CommunityProfile";
import { communities, communitySlug, getCommunity } from "@/lib/communities";
import { upcomingEvents } from "@/lib/events";
import { presentPlaylist, presentSession } from "@/lib/music";
import { getCommunityMusic } from "@/lib/music-server";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return communities.map((community) => ({ slug: communitySlug(community) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) {
    return { title: "Not found" };
  }
  return {
    title: community.name,
    description: community.description || community.sounds,
    alternates: { canonical: `/sounds/${communitySlug(community)}` },
  };
}

export default async function SoundCommunityPage({ params }) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) {
    notFound();
  }
  const music = await getCommunityMusic(community.id);
  const events = upcomingEvents().filter((event) => event.communities.includes(community.id));

  return (
    <CommunityProfile
      community={community}
      playlists={music.playlists.map(presentPlaylist)}
      sessions={music.sessions.map(presentSession)}
      artists={music.artists}
      djs={music.djs}
      events={events}
    />
  );
}
