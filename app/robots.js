import { site } from "@/lib/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/waitlist/", "/admin", "/stage"],
    },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
