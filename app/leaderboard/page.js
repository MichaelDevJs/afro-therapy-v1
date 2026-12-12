import Link from "next/link";
import PageHero from "@/components/PageHero";
import VoteNotice from "@/components/VoteNotice";
import { getCommunity } from "@/lib/communities";
import { getLeaderboard } from "@/lib/road-server";

export const metadata = {
  title: "Leaderboard",
  description: "Live artist rankings for XFRORAVE. Votes do not guarantee bookings.",
  alternates: { canonical: "/leaderboard" },
};

export default async function LeaderboardPage() {
  const rows = await getLeaderboard();

  return (
    <>
      <PageHero kicker="XFRORAVE" title="Leaderboard">
        <p>Counted votes only. Unconfirmed emails stay off this list.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <VoteNotice />
        <ol className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
          {rows.length === 0 ? <li className="py-4">Rankings appear when a campaign is public and votes are confirmed.</li> : null}
          {rows.map((row) => {
            const community = getCommunity(row.communityId);
            return (
              <li key={row.slug}>
                <Link href={`/vote/artist/${row.slug}`} className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-4">
                  <span className="font-display text-3xl text-plum">{row.rank}</span>
                  <span>
                    <span className="block font-display text-4xl">{row.name}</span>
                    <span className="text-sm">{community?.name || row.communityId}</span>
                  </span>
                  <span>{row.votes}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
