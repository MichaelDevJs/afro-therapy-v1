import { communities } from "./communities";

export const events = [
  {
    id: "at-2027-berlin",
    slug: "afro-therapy-2027-berlin",
    name: "XFRORAVE +",
    edition: "2027",
    city: "Berlin",
    country: "Germany",
    date: null,
    startTime: null,
    endTime: null,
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
      "The flagship multi-sound edition for Berlin. Date, venue, capacity and lineup are not confirmed. Dedicated raves sit between flagship editions.",
  },
];

export function getEvent(slug) {
  return events.find((event) => event.slug === slug) || null;
}

export function upcomingEvents() {
  return events.filter((event) => event.status !== "COMPLETED" && event.status !== "CANCELLED");
}
