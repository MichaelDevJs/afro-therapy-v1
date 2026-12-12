import Link from "next/link";
import CommunityName from "@/components/CommunityName";
import PageHero from "@/components/PageHero";
import PlaylistCard from "@/components/music/PlaylistCard";
import SessionCard from "@/components/music/SessionCard";
import { communities, communitySlug } from "@/lib/communities";
import { presentPlaylist, presentSession } from "@/lib/music";
import { getPlaylists, getSessions } from "@/lib/music-server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Music",
  description: "XFRORAVE playlists on Spotify and DJ sessions on YouTube, one catalogue for every musical community.",
  alternates: { canonical: "/music" },
};

export default async function MusicPage() {
  const [playlists, sessions] = await Promise.all([getPlaylists(), getSessions()]);
  const featuredPlaylists = playlists.filter((playlist) => playlist.featured).slice(0, 3);
  const shownPlaylists = (featuredPlaylists.length > 0 ? featuredPlaylists : playlists.slice(0, 3)).map(presentPlaylist);
  const featuredSessions = sessions.filter((session) => session.featured).slice(0, 3);
  const shownSessions = (featuredSessions.length > 0 ? featuredSessions : sessions.slice(0, 3)).map(presentSession);

  return (
    <>
      <PageHero kicker="Discover" title="Sessions and playlists">
        <p>Playlists for every community. DJ sessions when they are cleared to go out. The audio stays on Spotify and YouTube.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-14">
        <div className="flex flex-wrap gap-4">
          <Link href="/music/playlists" className="bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
            Playlists
          </Link>
          <Link href="/music/sessions" className="border border-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-plum">
            DJ sessions
          </Link>
        </div>

        <section>
          <h2 className="font-display text-5xl text-plum">Communities</h2>
          <ul className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {communities.map((community) => (
              <li key={community.id}>
                <Link href={`/sounds/${communitySlug(community)}`} className="grid gap-2 py-4 md:grid-cols-[18rem_1fr] md:items-baseline">
                  <span className="font-display text-3xl text-plum md:text-4xl">
                    <CommunityName community={community} />
                  </span>
                  <span>{community.sounds}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-5xl text-plum">Playlists</h2>
            <Link href="/music/playlists" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              All playlists
            </Link>
          </div>
          {shownPlaylists.length > 0 ? (
            <div className="mt-6 grid gap-8">
              {shownPlaylists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          ) : (
            <p className="mt-4">Official playlists will land here. Nothing is listed until it is published.</p>
          )}
        </section>

        <section>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-5xl text-plum">Sessions</h2>
            <Link href="/music/sessions" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              All sessions
            </Link>
          </div>
          {shownSessions.length > 0 ? (
            <div className="mt-6 grid gap-8">
              {shownSessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <p className="mt-4">Mixes appear here after the DJ has approved publication and the music rights are cleared.</p>
          )}
        </section>
      </div>
    </>
  );
}
