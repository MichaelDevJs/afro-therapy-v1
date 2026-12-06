import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "About",
  description: "Afro Therapy is an independent festival brand for African, Caribbean and global Black sounds.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About" title="We all need some.">
        <p>Music is our therapy. The phrase is the brand. It is not a medical service.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            Afro Therapy is an independent entertainment, music, festival and cultural brand. It celebrates African,
            Caribbean and global Black sounds, and it puts different communities in the same room.
          </p>
          <p>
            Festivals, live performances, DJ experiences. The aim is a recognisable festival brand, where the crowd,
            the atmosphere and the day are the reason to come.
          </p>
          <p>
            The first flagship is AFRO THERAPY ++ in Berlin, 2027. Twelve noon to ten at night. One stage. Takeovers
            through the day. A target of more than 10,000 people. The date, the venue and the line-up will be published
            when they are confirmed.
          </p>
        </div>
        <aside className="bg-cream p-8">
          <p className="font-display text-5xl leading-none text-plum">Berlin 2027</p>
          <p className="mt-4">10 hours. One stage. Global Black sounds.</p>
          <Link href="/events/afro-therapy-2027-berlin" className="mt-6 inline-block text-sm uppercase tracking-[0.16em] underline underline-offset-4">
            Flagship event
          </Link>
        </aside>
      </div>
    </>
  );
}
