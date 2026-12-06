import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Community",
  description: "Afro Therapy brings different flags into the same room. Bring your flag. Rep your roots.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  return (
    <>
      <PageHero kicker="Community" title="Different flags. Same energy.">
        <p>The crowd is the headline. Jersey on. Flag up. Your sound beside another.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-2">
        <div className="space-y-6 text-lg leading-relaxed">
          <p>Bring your flag. Rep your roots. West Africa, East Africa, Southern Africa, the Caribbean, Europe and the States — one stage, one afternoon into night.</p>
          <p>Pretty girls love Afro Therapy.</p>
          <p className="font-serif text-2xl">Your doctor sent you here.</p>
          <p>That is entertainment, not a clinic. Music is the appointment.</p>
        </div>
        <div className="bg-plum p-8 text-paper">
          <h2 className="font-display text-5xl leading-none">How to show up</h2>
          <ul className="mt-6 space-y-3 text-lg">
            <li>Bring a flag.</li>
            <li>Wear the jersey.</li>
            <li>Learn the next sound.</li>
            <li>Leave room for the next sound.</li>
          </ul>
          <Link href="/#waitlist" className="mt-8 inline-flex border border-paper px-5 py-3 text-xs uppercase tracking-[0.18em]">
            Join the waitlist
          </Link>
        </div>
      </div>
    </>
  );
}
