import Image from "next/image";
import { notFound } from "next/navigation";
import CommunityName from "@/components/CommunityName";
import WaitlistForm from "@/components/WaitlistForm";
import { getCommunity } from "@/lib/communities";
import { eventCta, formatEventDate, formatHours, formatPrice, statusLabel } from "@/lib/event-status";
import { events, getEvent } from "@/lib/events";
import { site } from "@/lib/site";
import { ticketHref } from "@/lib/ticketing";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) {
    return { title: "Event" };
  }
  return {
    title: `${event.name} ${event.city}`,
    description: event.description,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: `${event.name} — ${event.city} ${event.edition || ""}`.trim(),
      description: event.description,
    },
  };
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) {
    notFound();
  }

  const date = formatEventDate(event);
  const price = formatPrice(event);
  const hours = formatHours(event);
  const tickets = ticketHref(event);
  const cta = eventCta(event);
  const sounds = event.communities.map(getCommunity).filter(Boolean);
  const structuredData = eventStructuredData(event);

  return (
    <>
      {structuredData ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      ) : null}
      <article>
        <header className="border-b border-plum/15 bg-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[0.9fr_1.1fr] md:py-20">
            {event.poster ? (
              <Image src={event.poster} alt="" width={900} height={1200} className="w-full border border-charcoal/20 object-cover" />
            ) : (
              <div className="flex aspect-[3/4] flex-col justify-between bg-plum p-6 text-paper">
                <p className="text-xs uppercase tracking-[0.28em] text-lilac">Poster to come</p>
                <p className="font-display text-6xl leading-[0.84] md:text-7xl">{event.name}</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-plum">{statusLabel(event.status)}</p>
              <h1 className="mt-3 font-display text-6xl leading-[0.86] text-plum md:text-8xl">{event.name}</h1>
              <p className="mt-4 font-serif text-3xl">
                {event.city}, {event.country}
                {event.edition ? ` — ${event.edition}` : ""}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">{event.description}</p>
              <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
                <Fact term="Date" value={date || "To be announced"} />
                <Fact term="Hours" value={hours || "To be announced"} />
                <Fact term="Venue" value={event.venue || "To be announced"} />
                <Fact term="Tickets" value={price ? `From ${price}` : "Price to be announced"} />
                {event.attendanceTarget ? (
                  <Fact term="Attendance target" value={`${event.attendanceTarget.toLocaleString("en-GB")}+`} />
                ) : null}
                {event.ticketProvider ? <Fact term="Tickets via" value={event.ticketProvider} /> : null}
              </dl>
              <div className="mt-8">
                {cta.type === "tickets" && tickets ? (
                  <a
                    href={tickets}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper"
                  >
                    Get tickets
                  </a>
                ) : null}
                {cta.type === "waitlist" ? (
                  <a
                    href="#waitlist"
                    className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper"
                  >
                    Join the waitlist
                  </a>
                ) : null}
                {cta.type === "disabled" ? <p className="text-xs uppercase tracking-[0.18em]">{cta.label}</p> : null}
              </div>
            </div>
          </div>
        </header>

        {event.lineup.length > 0 ? (
          <section className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="font-display text-5xl text-plum">Line-up</h2>
            <ul className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {event.lineup.map((artist) => (
                <li key={artist} className="py-3 font-display text-3xl">
                  {artist}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="font-display text-5xl text-plum">Line-up</h2>
            <p className="mt-4 max-w-xl text-lg">Artists will be announced when they are booked. No names before then.</p>
          </section>
        )}

        {sounds.length > 0 ? (
          <section className="border-y border-plum/15 bg-cream">
            <div className="mx-auto max-w-6xl px-5 py-14">
              <h2 className="font-display text-5xl text-plum">On this stage</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {sounds.map((sound) => (
                  <li key={sound.id}>
                    <p className="font-display text-3xl">
                      <CommunityName community={sound} />
                    </p>
                    <p className="text-sm">{sound.sounds}</p>
                    {sound.description ? <p className="mt-1 max-w-md text-sm leading-relaxed">{sound.description}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {cta.type === "waitlist" ? (
          <section id="waitlist" className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="font-display text-6xl leading-none text-plum">Your next appointment.</h2>
            <div className="mt-8">
              <WaitlistForm />
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}

function Fact({ term, value }) {
  return (
    <div>
      <dt className="uppercase tracking-[0.16em] text-charcoal/70">{term}</dt>
      <dd className="mt-1 text-base">{value}</dd>
    </div>
  );
}

function eventStructuredData(event) {
  if (!event.date || !event.venue) {
    return null;
  }
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: `${site.url}/events/${event.slug}`,
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.city,
        addressCountry: event.country,
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Afro Therapy",
      url: site.url,
    },
  };
}
