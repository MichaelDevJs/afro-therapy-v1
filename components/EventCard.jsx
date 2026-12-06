import Image from "next/image";
import Link from "next/link";
import { eventCta, formatEventDate, formatHours, formatPrice, statusLabel } from "@/lib/event-status";
import { ticketHref } from "@/lib/ticketing";

export default function EventCard({ event, featured = false }) {
  const cta = eventCta(event);
  const date = formatEventDate(event);
  const price = formatPrice(event);
  const hours = formatHours(event);
  const tickets = ticketHref(event);

  return (
    <article className={`border border-charcoal/20 bg-paper ${featured ? "md:grid md:grid-cols-[0.8fr_1.2fr]" : ""}`}>
      <Link href={`/events/${event.slug}`} className="block bg-plum text-paper">
        {event.poster ? (
          <Image src={event.poster} alt="" width={900} height={1200} className="aspect-[3/4] w-full object-cover" />
        ) : (
          <div className="flex aspect-[3/4] flex-col justify-between p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-lilac">Poster to come</p>
            <div>
              <p className="font-display text-6xl leading-[0.84] md:text-7xl">{event.name}</p>
              <p className="mt-4 font-serif text-2xl">
                {event.city} — {event.edition}
              </p>
            </div>
          </div>
        )}
      </Link>
      <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-plum">{statusLabel(event.status)}</p>
          <h2 className="mt-3 font-display text-5xl leading-none md:text-6xl">
            <Link href={`/events/${event.slug}`}>{event.name}</Link>
          </h2>
          <p className="mt-4 font-serif text-2xl">
            {event.city}, {event.country}
            {event.edition ? ` — ${event.edition}` : ""}
          </p>
          <dl className="mt-6 grid gap-3 text-sm">
            <div>
              <dt className="uppercase tracking-[0.16em] text-charcoal/70">Date</dt>
              <dd>{date || "To be announced"}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-charcoal/70">Hours</dt>
              <dd>{hours || "To be announced"}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-charcoal/70">Venue</dt>
              <dd>{event.venue || "To be announced"}</dd>
            </div>
            {price ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-charcoal/70">Tickets from</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {event.attendanceTarget ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-charcoal/70">Attendance target</dt>
                <dd>{event.attendanceTarget.toLocaleString("en-GB")}+</dd>
              </div>
            ) : null}
          </dl>
          </div>
        <div>
          {cta.type === "tickets" && tickets ? (
            <a
              href={tickets}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep"
            >
              {cta.label}
            </a>
          ) : null}
          {cta.type === "waitlist" ? (
            <Link
              href={`/events/${event.slug}#waitlist`}
              className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep"
            >
              {cta.label}
            </Link>
          ) : null}
          {cta.type === "disabled" ? (
            <p className="text-xs uppercase tracking-[0.18em]">{cta.label}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
