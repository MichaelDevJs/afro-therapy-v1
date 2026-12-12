import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description: site.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About" title={site.slogan}>
        <p>{site.positioning} XFRORAVE is not a medical service.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            XFRORAVE is a European music, culture and entertainment brand rooted in global Afro and diaspora sounds.
            It puts international talent next to artists, DJs, dancers and creative communities based in Europe.
          </p>
          <p>{site.philosophy}</p>
          <p>
            The flagship is {site.flagship}. Berlin is the first market. Seasonal editions and dedicated raves stay
            configurable. Dates, venues, capacities and lineups are published only when they are confirmed.
          </p>
        </div>
        <aside className="bg-cream p-8">
          <p className="text-4xl font-semibold leading-none tracking-tight">{site.flagship}</p>
          <p className="mt-4">Berlin. Date, venue and lineup are not confirmed.</p>
          <Link href="/events/afro-therapy-2027-berlin" className="mt-6 inline-block text-sm uppercase tracking-[0.16em] underline underline-offset-4">
            Flagship event
          </Link>
        </aside>
      </div>
    </>
  );
}
