import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Community",
  description: "XFRORAVE brings different flags into the same room. Bring your flag. Rep your roots.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  return (
    <>
      <PageHero kicker="Work with us" title="Your kind of people.">
        <p>Artists, DJs, dancers, creators, brands and partners. A form is an application, not a booking.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-2">
        <div className="space-y-6 text-lg leading-relaxed">
          <p>XFRORAVE brings global Afro and diaspora sounds together with people who live and work in Europe.</p>
          <p>Fashion, dance, food, beauty and cultural showcases sit beside the music. Showcase places are approved one by one.</p>
        </div>
        <div className="bg-charcoal p-8 text-white">
          <h2 className="text-4xl font-semibold leading-none">Apply</h2>
          <ul className="mt-6 space-y-3 text-lg">
            <li><Link href="/talent" className="underline underline-offset-4">Artists, DJs and dancers</Link></li>
            <li><Link href="/creators" className="underline underline-offset-4">Creators</Link></li>
            <li><Link href="/partners" className="underline underline-offset-4">Partnerships</Link></li>
            <li><Link href="/brands" className="underline underline-offset-4">Showcases</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}
