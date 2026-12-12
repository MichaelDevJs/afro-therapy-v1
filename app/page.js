import Link from "next/link";
import CommunityName from "@/components/CommunityName";
import EventCard from "@/components/EventCard";
import FeaturedVotes from "@/components/FeaturedVotes";
import LiveScreen from "@/components/LiveScreen";
import WaitlistForm from "@/components/WaitlistForm";
import WristbandCollection from "@/components/WristbandCollection";
import { communities, communitySlug } from "@/lib/communities";
import { upcomingEvents } from "@/lib/events";
import { getFeaturedArtists, getWristbands } from "@/lib/road-server";
import { getScreen } from "@/lib/screen-server";
import { site } from "@/lib/site";

const roles = [
  { href: "/talent", label: "Artists" },
  { href: "/talent", label: "DJs" },
  { href: "/talent", label: "Dancers" },
  { href: "/creators", label: "Influencers" },
  { href: "/creators", label: "Content creators" },
  { href: "/partners", label: "Partners" },
  { href: "/brands", label: "Showcases" },
];

export default async function HomePage() {
  const events = upcomingEvents();
  const [screen, featured, wristbands] = await Promise.all([
    getScreen("WEBSITE_HERO"),
    getFeaturedArtists(),
    getWristbands(),
  ]);

  return (
    <>
      <LiveScreen initial={screen} channel="WEBSITE_HERO" />
      <FeaturedVotes data={featured} />
      <WristbandCollection products={wristbands} />

      <section className="border-y border-charcoal/10 bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Discover our sounds</h2>
            <Link href="/music" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              Sessions
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-lg text-muted">The same sound names, across flagship editions and dedicated raves.</p>
          <ul className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {communities.map((community) => (
              <li key={community.id}>
                <Link href={`/sounds/${communitySlug(community)}`} className="grid gap-2 py-4 md:grid-cols-[18rem_1fr] md:items-baseline">
                  <span className="text-2xl font-semibold tracking-tight">
                    <CommunityName community={community} />
                  </span>
                  <span className="text-muted">
                    <span className="block">{community.sounds}</span>
                    {community.description ? <span className="mt-1 block text-sm leading-relaxed">{community.description}</span> : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Upcoming raves</h2>
          <Link href="/events" className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">
            All events
          </Link>
        </div>
        <div className="grid gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} featured />
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{site.slogan}</h2>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            European-based artists, DJs, dancers and collectives, alongside international talent. Dedicated raves are announced when the demand, the talent and the date are real.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/talent" className="border border-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]">
              European talent
            </Link>
            <Link href="/community" className="border border-white/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]">
              Work with us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Discover the community</h2>
        <ul className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
          {roles.map((role) => (
            <li key={role.label}>
              <Link href={role.href} className="flex items-center justify-between py-4 text-2xl font-semibold tracking-tight">
                {role.label}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="waitlist" className="border-t border-charcoal/10 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1fr] md:py-24">
          <div>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Join the waitlist</h2>
            <p className="mt-6 max-w-md text-lg text-muted">Announcements when there is something confirmed to say. No account required.</p>
          </div>
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
