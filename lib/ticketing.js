export function ticketHref(event) {
  if (!event?.ticketUrl) {
    return null;
  }

  let url;
  try {
    url = new URL(event.ticketUrl);
  } catch {
    return null;
  }

  const params = {
    utm_source: "afro-therapy",
    utm_medium: "website",
    utm_campaign: event.slug,
  };

  Object.entries(params).forEach(([key, value]) => {
    if (!url.searchParams.has(key)) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}
