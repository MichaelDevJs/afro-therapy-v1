import { Fraunces, Outfit } from "next/font/google";
import SiteFrame from "@/components/SiteFrame";
import { events } from "@/lib/events";
import { eventCta } from "@/lib/event-status";
import { brand } from "@/lib/brand";
import { site } from "@/lib/site";
import { ticketHref } from "@/lib/ticketing";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.positioning}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Afro Festival Germany",
    "Afro Festival Berlin",
    "African Music Festival Europe",
    "Afrobeats Festival Germany",
    "Amapiano Festival Germany",
    "Black Music Festival Berlin",
    "Afro Events Europe",
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [{ url: brand.assets.wordmark.onDark.src, alt: brand.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [brand.assets.wordmark.onDark.src],
  },
  icons: {
    icon: brand.assets.symbol.onLight.src,
  },
};

function primaryCta() {
  const onSale = events.find((event) => eventCta(event).type === "tickets" && ticketHref(event));
  if (onSale) {
    return { href: ticketHref(onSale), label: "Get tickets", shortLabel: "Tickets", external: true };
  }
  return { href: "/#waitlist", label: "Join the waitlist", shortLabel: "Waitlist", external: false };
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteFrame cta={primaryCta()}>{children}</SiteFrame>
      </body>
    </html>
  );
}
