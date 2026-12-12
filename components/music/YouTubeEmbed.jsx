"use client";

import { useState } from "react";
import { youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/music";

export default function YouTubeEmbed({ url, title }) {
  const [loaded, setLoaded] = useState(false);
  const watchUrl = youtubeWatchUrl(url);
  const embedUrl = youtubeEmbedUrl(url);

  if (!watchUrl) {
    return <p className="text-sm">YouTube video link not ready yet.</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep"
        >
          Watch on YouTube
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
        <div className="mt-4 aspect-video">
          <iframe
            className="h-full w-full"
            src={embedUrl}
            title={`${title} on YouTube`}
            width={640}
            height={360}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : null}
      <p className="mt-3 max-w-xl text-xs leading-relaxed text-charcoal/80">
        The player stays off until you load it, and uses YouTube&apos;s privacy-enhanced domain. YouTube may set its own cookies after that. XFRORAVE does not host or stream this audio.
      </p>
    </div>
  );
}
