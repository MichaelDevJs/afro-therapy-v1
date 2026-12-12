import PageHero from "@/components/PageHero";
import PlaylistCard from "@/components/music/PlaylistCard";
import { presentPlaylist } from "@/lib/music";
import { getPlaylists } from "@/lib/music-server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Playlists",
  description: "XFRORAVE playlists on Spotify, one for each musical community.",
  alternates: { canonical: "/music/playlists" },
};

export default async function PlaylistsPage() {
  const playlists = (await getPlaylists()).map(presentPlaylist);

  return (
    <>
      <PageHero kicker="XFRORAVE Playlists" title="The playlists">
        <p>Each community has an official Spotify playlist. Press play here, or open it on Spotify. We do not stream the audio.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14">
        {playlists.length > 0 ? (
          playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)
        ) : (
          <p>Official playlists will land here. Nothing is listed until it is published.</p>
        )}
      </div>
    </>
  );
}
