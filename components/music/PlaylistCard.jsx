import Image from "next/image";
import CommunityName from "@/components/CommunityName";
import SpotifyEmbed from "@/components/music/SpotifyEmbed";
import { safeLink } from "@/lib/music";

export default function PlaylistCard({ playlist, heading = "h2" }) {
  const Heading = heading;
  const cover = playlist.coverUrl;

  return (
    <article className="border border-charcoal/20 bg-paper md:grid md:grid-cols-[16rem_1fr]">
      <div className="bg-plum text-paper">
        {cover ? (
          <Image src={cover} alt="" width={800} height={800} unoptimized className="aspect-square w-full object-cover" />
        ) : (
          <div className="flex aspect-square flex-col justify-end p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-lilac">XFRORAVE Playlists</p>
            <p className="mt-4 font-display text-5xl leading-none">{playlist.title}</p>
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-plum">
            {playlist.community ? <CommunityName community={playlist.community} /> : "XFRORAVE"}
            {playlist.featured ? " · Featured" : ""}
          </p>
          <Heading className="mt-3 font-display text-5xl leading-none md:text-6xl">{playlist.title}</Heading>
          {playlist.description ? <p className="mt-4 max-w-xl leading-relaxed">{playlist.description}</p> : null}
          {playlist.artists.length > 0 ? (
            <p className="mt-4 text-sm">
              Featured artists:{" "}
              {playlist.artists.map((artist, index) => {
                const link = safeLink(artist.link);
                return (
                  <span key={artist.id || artist.name}>
                    {index > 0 ? ", " : ""}
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        {artist.name}
                      </a>
                    ) : (
                      artist.name
                    )}
                  </span>
                );
              })}
            </p>
          ) : null}
        </div>
        <SpotifyEmbed url={playlist.spotifyUrl} title={playlist.title} />
      </div>
    </article>
  );
}
