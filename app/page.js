import Link from "next/link";
import CommunityName from "@/components/CommunityName";
import EventCard from "@/components/EventCard";
import WaitlistForm from "@/components/WaitlistForm";
import { communities, communitySlug } from "@/lib/communities";
import { upcomingEvents } from "@/lib/events";

const roles = [
  { href: "/talent", label: "Artists" },
  { href: "/talent", label: "DJs" },
  { href: "/talent", label: "Dancers" },
  { href: "/creators", label: "Influencers" },
  { href: "/creators", label: "Content creators" },
  { href: "/creators", label: "Promoters" },
  { href: "/partners", label: "Sponsors" },
  { href: "/brands", label: "Black-owned brands" },
  { href: "/talent", label: "Photographers" },
  { href: "/talent", label: "Videographers" },
];

export default function HomePage() {
  const events = upcomingEvents();

  return (
    <>
      <section className="border-b border-plum/15 bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="text-xs uppercase tracking-[0.32em]">Flagship festival</p>
          <h1 className="mt-4 font-display text-[18vw] leading-[0.8] text-plum md:text-[8.5rem]">
            Afro Therapy <span className="text-charcoal">++</span>
          </h1>
          <p className="mt-6 font-serif text-3xl md:text-5xl">Berlin — 2027</p>
          <p className="mt-8 max-w-3xl font-display text-5xl leading-[0.88] md:text-7xl">The crowd is the headline.</p>
          <p className="mt-6 text-sm uppercase tracking-[0.22em]">10 hours. One stage. Global Black sounds.</p>
          <p className="mt-4 max-w-xl text-lg">
            12:00–22:00. One physical stage. 10,000+ attendance target. Date and venue to be announced.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#waitlist"
              className="bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep"
            >
              Join the waitlist
            </a>
            <Link
              href="/events/afro-therapy-2027-berlin"
              className="border border-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-plum"
            >
              The festival
            </Link>
          </div>
          <p className="mt-10 font-serif text-2xl italic">Different flags. Same energy.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-6xl leading-none text-plum md:text-7xl">Upcoming</h2>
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

      <section className="border-y border-plum/15 bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="font-display text-6xl leading-none text-plum md:text-7xl">Find your therapy</h2>
          <p className="mt-4 max-w-xl text-lg">Every sound. Every flag. One stage.</p>
          <ul className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {communities.map((community) => (
              <li key={community.id}>
                <Link href={`/sounds#${communitySlug(community)}`} className="grid gap-2 py-4 md:grid-cols-[18rem_1fr] md:items-baseline">
                  <span className="font-display text-3xl tracking-wide text-plum md:text-4xl">
                    <CommunityName community={community} />
                  </span>
                  <span>
                    <span className="block">{community.sounds}</span>
                    {community.description ? <span className="mt-1 block text-sm leading-relaxed">{community.description}</span> : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-plum text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="max-w-4xl font-display text-6xl leading-[0.86] md:text-8xl">Different flags. Same energy.</h2>
          <p className="mt-8 max-w-2xl font-serif text-2xl leading-snug md:text-3xl">
            Bring your flag. Wear the jersey. Rep your roots. West, south, east, the Caribbean, the UK, the US and the
            room in between — one crowd.
          </p>
          <Link
            href="/community"
            className="mt-10 inline-flex border border-paper px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            The community
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="font-display text-6xl leading-none text-plum md:text-7xl">Get involved</h2>
        <ul className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
          {roles.map((role) => (
            <li key={role.label}>
              <Link href={role.href} className="flex items-center justify-between py-4 font-display text-4xl tracking-wide hover:text-plum">
                {role.label}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="waitlist" className="border-t border-plum/15 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1fr] md:py-24">
          <div>
            <h2 className="font-display text-6xl leading-[0.86] text-plum md:text-8xl">Your next appointment.</h2>
            <p className="mt-6 max-w-md text-lg">Announcements and ticket releases. No account required.</p>
          </div>
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
