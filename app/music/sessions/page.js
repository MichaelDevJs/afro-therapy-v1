import PageHero from "@/components/PageHero";
import SessionCard from "@/components/music/SessionCard";
import { presentSession } from "@/lib/music";
import { getSessions } from "@/lib/music-server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sessions",
  description: "XFRORAVE DJ sessions, recorded mixes published on YouTube when distribution is approved.",
  alternates: { canonical: "/music/sessions" },
};

export default async function SessionsPage() {
  const sessions = (await getSessions()).map(presentSession);

  return (
    <>
      <PageHero kicker="XFRORAVE Sessions" title="The sessions">
        <p>Recorded DJ mixes. A session is public only when the DJ has approved it and the music rights are cleared.</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14">
        {sessions.length > 0 ? (
          sessions.map((session) => <SessionCard key={session.id} session={session} />)
        ) : (
          <p>Mixes appear here after the DJ has approved publication and the music rights are cleared.</p>
        )}
      </div>
    </>
  );
}
