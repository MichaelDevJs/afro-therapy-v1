import Link from "next/link";
import CommunityName from "@/components/CommunityName";
import PageHero from "@/components/PageHero";
import { communities, communitySlug } from "@/lib/communities";

export const metadata = {
  title: "Our Sounds",
  description: "The musical communities of XFRORAVE, from Afrobeats and amapiano to dancehall, afro house and Made in Germany.",
  alternates: { canonical: "/sounds" },
};

export default function SoundsPage() {
  return (
    <>
      <PageHero kicker="Our sounds" title="Every sound. Every flag. One stage.">
        <p>
          These are the permanent XFRORAVE programming identities. The same names, the same system, every event.
          Playlists and DJ sessions live with each sound, and together on{" "}
          <Link href="/music" className="underline underline-offset-4">
            Music
          </Link>
          .
        </p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ul className="grid gap-10">
          {communities.map((community) => (
            <li key={community.id} id={communitySlug(community)} className="scroll-mt-28 border-t border-charcoal/15 pt-6">
              <h2 className="font-display text-5xl text-plum md:text-6xl">
                <Link href={`/sounds/${communitySlug(community)}`} className="hover:underline">
                  <CommunityName community={community} />
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-lg">{community.sounds}</p>
              {community.description ? <p className="mt-3 max-w-2xl leading-relaxed">{community.description}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
