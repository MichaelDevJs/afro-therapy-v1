import Link from "next/link";
import CommunityName from "@/components/CommunityName";
import PageHero from "@/components/PageHero";
import PlaylistCard from "@/components/music/PlaylistCard";
import SessionCard from "@/components/music/SessionCard";
import WaitlistForm from "@/components/WaitlistForm";
import { communityPlaces } from "@/lib/communities";
import { formatEventDate, statusLabel } from "@/lib/event-status";
import { safeLink } from "@/lib/music";

export default function CommunityProfile({ community, playlists, sessions, artists, djs, events }) {
  const places = communityPlaces(community);
  const [official, ...morePlaylists] = playlists;

  return (
    <>
      <PageHero kicker="Our sounds" title={<CommunityName community={community} />}>
        <p>{community.description || community.sounds}</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-14">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl text-plum">Genres</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(community.genres || []).map((genre) => (
                <li key={genre} className="border border-charcoal/20 px-3 py-2 text-xs uppercase tracking-[0.16em]">
                  {genre}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-4xl text-plum">Countries</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {places.map((place) => (
                <li key={place} className="border border-charcoal/20 px-3 py-2 text-xs uppercase tracking-[0.16em]">
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl text-plum">Official playlist</h2>
            <Link href="/music/playlists" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              All playlists
            </Link>
          </div>
          <div className="mt-6">
            {official ? (
              <PlaylistCard playlist={official} heading="h3" />
            ) : (
              <p>The official playlist for this community is not public yet.</p>
            )}
          </div>
          {morePlaylists.length > 0 ? (
            <div className="mt-8 grid gap-8">
              {morePlaylists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} heading="h3" />
              ))}
            </div>
          ) : null}
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl text-plum">DJ sessions</h2>
            <Link href="/music/sessions" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              All sessions
            </Link>
          </div>
          {sessions.length > 0 ? (
            <div className="mt-6 grid gap-8">
              {sessions.map((session) => (
                <SessionCard key={session.id} session={session} heading="h3" />
              ))}
            </div>
          ) : (
            <p className="mt-4">DJ sessions appear here after publication is approved and the music rights are cleared.</p>
          )}
        </section>

        <section>
          <h2 className="font-display text-5xl text-plum">Featured artists and DJs</h2>
          {artists.length === 0 && djs.length === 0 ? (
            <p className="mt-4">Names land here when a published playlist or session includes them.</p>
          ) : (
            <ul className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {artists.map((person) => (
                <Person key={person.id || person.name} person={person} role="Artist" />
              ))}
              {djs.map((person) => (
                <Person key={person.id || person.name} person={person} role="DJ" />
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="font-display text-5xl text-plum">Upcoming events</h2>
          {events.length > 0 ? (
            <ul className="mt-6 border-b border-charcoal/15">
              {events.map((event) => (
                <li key={event.id} className="flex flex-wrap items-baseline justify-between gap-3 border-t border-charcoal/15 py-4">
                  <Link href={`/events/${event.slug}`} className="font-display text-4xl text-plum">
                    {event.name}
                  </Link>
                  <span className="text-sm">
                    {[formatEventDate(event) || "Date to be announced", event.city, statusLabel(event.status)].join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4">No date is on the calendar for this sound yet.</p>
          )}
        </section>
      </div>

      <section id="waitlist" className="border-t border-plum/15 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-6xl leading-[0.86] text-plum">Your next appointment.</h2>
            <p className="mt-6 max-w-md text-lg">
              {community.name} is part of the room. Announcements and ticket releases. No account required.
            </p>
          </div>
          <WaitlistForm initialInterests={[community.id]} />
        </div>
      </section>
    </>
  );
}

function Person({ person, role }) {
  const link = safeLink(person.link);
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-3 py-3">
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="font-display text-3xl underline underline-offset-4">
          {person.name}
        </a>
      ) : (
        <span className="font-display text-3xl">{person.name}</span>
      )}
      <span className="text-xs uppercase tracking-[0.16em]">{role}</span>
    </li>
  );
}
