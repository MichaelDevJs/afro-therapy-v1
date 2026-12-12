import Link from "next/link";
import PageHero from "@/components/PageHero";
import VoteNotice from "@/components/VoteNotice";
import { communities, communitySlug } from "@/lib/communities";
import { getRoadCampaign } from "@/lib/road-server";

export const metadata = {
  title: "Vote",
  description: "Vote for the sounds you want at XFRORAVE 2027. A vote is not a booking.",
  alternates: { canonical: "/vote" },
};

export default async function VotePage() {
  const campaign = await getRoadCampaign();

  return (
    <>
      <PageHero kicker="Demand" title={campaign.name || "Road to XFRORAVE +"}>
        <p>Choose a musical community, then vote for one artist in that community. You can change the vote. Email confirmation is required before it counts.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <VoteNotice />
        <p className="mt-6 text-sm uppercase tracking-[0.16em]">{campaign.open ? "Voting is open" : "Voting is not open yet"}</p>
        <ul className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
          {communities.map((community) => (
            <li key={community.id}>
              <Link href={`/vote/${communitySlug(community)}`} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-display text-3xl text-plum md:text-4xl">
                  {community.flag ? <span className="mr-2" aria-hidden="true">{community.flag}</span> : null}
                  {community.name}
                </span>
                <span className="text-sm">{community.sounds}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/leaderboard" className="text-sm uppercase tracking-[0.16em] underline underline-offset-4">Leaderboard</Link>
        </p>
      </div>
    </>
  );
}
