import { Bebas_Neue, Fraunces, Outfit } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";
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
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
