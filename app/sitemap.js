import { communities, communitySlug } from "@/lib/communities";
import { events } from "@/lib/events";
import { publicPaths, site } from "@/lib/site";

export default function sitemap() {
  const now = new Date();
  const pages = publicPaths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
  }));
  const eventPages = events.map((event) => ({
    url: new URL(`/events/${event.slug}`, site.url).toString(),
    lastModified: now,
  }));
  const soundPages = communities.map((community) => ({
    url: new URL(`/sounds/${communitySlug(community)}`, site.url).toString(),
    lastModified: now,
  }));
  return [...pages, ...eventPages, ...soundPages];
}
