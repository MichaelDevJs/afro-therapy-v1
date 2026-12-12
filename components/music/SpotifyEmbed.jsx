"use client";

import { useState } from "react";
import { spotifyEmbedUrl, spotifyListenUrl } from "@/lib/music";

export default function SpotifyEmbed({ url, title }) {
  const [loaded, setLoaded] = useState(false);
  const listenUrl = spotifyListenUrl(url);
  const embedUrl = spotifyEmbedUrl(url);

  if (!listenUrl) {
    return <p className="text-sm">Spotify playlist link not ready yet.</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a
          href={listenUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep"
        >
          Listen on Spotify
        </a>
        {embedUrl && !loaded ? (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex border border-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-plum"
          >
            Load player
          </button>
        ) : null}
      </div>
      {loaded && embedUrl ? (
        <iframe
          className="mt-4 w-full"
          src={embedUrl}
          title={`${title} on Spotify`}
          width={640}
          height={352}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          style={{ border: 0, height: 352 }}
        />
      ) : null}
      <p className="mt-3 max-w-xl text-xs leading-relaxed text-charcoal/80">
        The player stays off until you load it. Spotify may set its own cookies after that. XFRORAVE does not host or stream this audio.
      </p>
    </div>
  );
}
