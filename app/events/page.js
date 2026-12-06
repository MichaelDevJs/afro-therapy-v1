import EventCard from "@/components/EventCard";
import PageHero from "@/components/PageHero";
import { events } from "@/lib/events";

export const metadata = {
  title: "Events",
  description: "Upcoming Afro Therapy festivals and experiences across Germany and Europe.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHero kicker="Events" title="The calendar">
        <p>One poster system. New cities when they are real. Nothing here is confirmed until we say it is.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14">
        {events.map((event) => (
          <EventCard key={event.id} event={event} featured />
        ))}
      </div>
    </>
  );
}
