import { communities } from "./communities";

export const events = [
  {
    id: "at-2027-berlin",
    slug: "afro-therapy-2027-berlin",
    name: "AFRO THERAPY ++",
    edition: "2027",
    city: "Berlin",
    country: "Germany",
    date: null,
    startTime: "12:00",
    endTime: "22:00",
    venue: null,
    attendanceTarget: 10000,
    status: "COMING_SOON",
    currency: "EUR",
    ticketPriceFrom: null,
    ticketProvider: null,
    ticketUrl: null,
    poster: null,
    lineup: [],
    communities: communities.map((community) => community.id),
    description:
      "Ten hours. One stage. Afrobeats, amapiano, dancehall, coupé-décalé, afro house and the sounds in between. Berlin, 2027. The crowd is the headline.",
  },
];

export function getEvent(slug) {
  return events.find((event) => event.slug === slug) || null;
}

export function upcomingEvents() {
  return events.filter((event) => event.status !== "COMPLETED" && event.status !== "CANCELLED");
}
