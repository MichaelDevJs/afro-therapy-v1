const statusCopy = {
  COMING_SOON: "Coming soon",
  WAITLIST: "Waitlist open",
  ON_SALE: "On sale",
  SOLD_OUT: "Sold out",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  POSTPONED: "Postponed",
};

export function statusLabel(status) {
  return statusCopy[status] || "To be announced";
}

export function eventCta(event) {
  if (event.status === "ON_SALE" && event.ticketUrl) {
    return { type: "tickets", label: "Get tickets" };
  }
  if (event.status === "SOLD_OUT") {
    return { type: "disabled", label: "Sold out" };
  }
  if (event.status === "CANCELLED") {
    return { type: "disabled", label: "Cancelled" };
  }
  if (event.status === "COMPLETED") {
    return { type: "disabled", label: "Event passed" };
  }
  return { type: "waitlist", label: "Join the waitlist" };
}

export function formatEventDate(event) {
  if (!event.date) {
    return null;
  }
  const parsed = new Date(`${event.date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function formatPrice(event) {
  if (event.ticketPriceFrom == null || !event.currency) {
    return null;
  }
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: event.currency,
  }).format(event.ticketPriceFrom);
}

export function formatHours(event) {
  if (!event.startTime || !event.endTime) {
    return null;
  }
  return `${event.startTime}–${event.endTime}`;
}
