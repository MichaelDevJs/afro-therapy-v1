import { Bebas_Neue, Fraunces, Outfit } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { events } from "@/lib/events";
import { eventCta } from "@/lib/event-status";
import { site } from "@/lib/site";
import { ticketHref } from "@/lib/ticketing";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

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
    default: "Afro Therapy — Afro Festival Berlin 2027",
    template: "%s — Afro Therapy",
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
    title: "Afro Therapy",
    description: site.description,
    url: site.url,
    siteName: "Afro Therapy",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/brand/afro-therapy-logo.png", alt: "Afro Therapy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Afro Therapy",
    description: site.description,
    images: ["/brand/afro-therapy-logo.png"],
  },
  icons: {
    icon: "/brand/afro-therapy-logo.png",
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
      className={`${display.variable} ${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader cta={primaryCta()} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
