import Image from "next/image";
import CommunityName from "@/components/CommunityName";
import YouTubeEmbed from "@/components/music/YouTubeEmbed";
import { formatMusicDate, safeLink, sessionLabel, trackLines } from "@/lib/music";

export default function SessionCard({ session, heading = "h2" }) {
  const Heading = heading;
  const lines = trackLines(session.tracklist);
  const djLink = safeLink(session.dj?.link);
  const recorded = formatMusicDate(session.recordedOn);
  const published = formatMusicDate(session.publicationDate);

  return (
    <article className="border border-charcoal/20 bg-paper md:grid md:grid-cols-[18rem_1fr]">
      <div className="bg-plum text-paper">
        {session.thumbnailUrl ? (
          <Image
            src={session.thumbnailUrl}
            alt=""
            width={960}
            height={540}
            unoptimized
            className="aspect-video w-full object-cover md:aspect-[3/4] md:h-full"
          />
        ) : (
          <div className="flex aspect-video flex-col justify-between p-5 md:aspect-[3/4] md:min-h-full">
            <p className="text-xs uppercase tracking-[0.22em] text-lilac">XFRORAVE Sessions</p>
            <p className="font-display text-5xl leading-none">{sessionLabel(session.sessionNumber)}</p>
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-plum">
            {sessionLabel(session.sessionNumber)}
            {session.featured ? " · Featured" : ""}
          </p>
          <Heading className="mt-3 font-display text-5xl leading-none md:text-6xl">{session.title}</Heading>
          {session.dj?.name ? (
            <p className="mt-4 font-serif text-2xl">
              {djLink ? (
                <a href={djLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {session.dj.name}
                </a>
              ) : (
                session.dj.name
              )}
            </p>
          ) : null}
          {session.countryName ? (
            <p className="mt-2 text-sm">
              <span aria-hidden="true">{session.countryFlag} </span>
              {session.countryName}
            </p>
          ) : null}
          {session.communities.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {session.communities.map((community) => (
                <li key={community.id}>
                  <CommunityName community={community} />
                </li>
              ))}
            </ul>
          ) : null}
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {session.duration ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-charcoal/70">Length</dt>
                <dd>{session.duration}</dd>
              </div>
            ) : null}
            {recorded ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-charcoal/70">Recorded</dt>
                <dd>{recorded}</dd>
              </div>
            ) : null}
            {published ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-charcoal/70">Published</dt>
                <dd>{published}</dd>
              </div>
            ) : null}
          </dl>
          {lines.length > 0 ? (
            <details className="mt-6">
              <summary className="cursor-pointer text-xs uppercase tracking-[0.18em]">Tracklist</summary>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
                {lines.map((line, index) => (
                  <li key={`${index}-${line}`}>{line}</li>
                ))}
              </ol>
            </details>
          ) : null}
        </div>
        <YouTubeEmbed url={session.youtubeUrl} title={session.title} />
      </div>
    </article>
  );
}
