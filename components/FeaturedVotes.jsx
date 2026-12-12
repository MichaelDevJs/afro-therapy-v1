"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import ArtistCard from "@/components/ArtistCard";
import { getCommunity, soundLabel } from "@/lib/communities";

export default function FeaturedVotes({ data }) {
  const artists = data?.artists || [];
  const scroller = useRef(null);
  const [sound, setSound] = useState("all");
  const [info, setInfo] = useState(false);
  const sounds = useMemo(() => {
    const ids = [...new Set(artists.map((artist) => artist.communityId))];
    return ids
      .map((id) => getCommunity(id))
      .filter(Boolean);
  }, [artists]);
  const visible = artists.filter((artist) => sound === "all" || artist.communityId === sound);

  function slide(direction) {
    scroller.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  }

  return (
    <section className="border-b border-charcoal/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="max-w-4xl text-4xl font-semibold leading-[0.95] tracking-tight md:text-6xl">Who do you want to see?</h2>
        <p className="mt-4 max-w-xl text-muted">{data?.notice}</p>
        <div className="mt-5 flex items-center gap-3">
          <Link href="/want" className="text-xs uppercase tracking-[0.16em] underline underline-offset-4">Ask for an artist</Link>
          <button
            type="button"
            aria-expanded={info}
            aria-controls="city-ask-note"
            aria-label="How a city ask works"
            onClick={() => setInfo((open) => !open)}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-charcoal/30 text-[11px]"
          >
            i
          </button>
        </div>
        {info ? (
          <p id="city-ask-note" className="mt-3 max-w-xl text-sm text-muted">
            Search Spotify for the artist, then add your location, country, and why you want to see them.
            Share the page so friends can add their name. We review each ask and decide whether they appear on the lineup.
          </p>
        ) : null}
        {sounds.length ? (
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by sound">
            <FilterButton active={sound === "all"} onClick={() => setSound("all")}>All</FilterButton>
            {sounds.map((community) => (
              <FilterButton key={community.id} active={sound === community.id} onClick={() => setSound(community.id)}>
                {soundLabel(community)}
              </FilterButton>
            ))}
          </div>
        ) : null}
        {visible.length === 0 ? (
          <p className="mt-8 max-w-xl text-lg">No featured artists are published yet.</p>
        ) : (
          <div className="relative mt-6">
            {visible.length > 1 ? (
              <>
                <button type="button" aria-label="Previous votes" onClick={() => slide(-1)} className="absolute top-1/2 left-0 z-10 -translate-y-1/2 opacity-50 hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                    <path d="M15 5 L8 12 L15 19" />
                  </svg>
                </button>
                <button type="button" aria-label="Next votes" onClick={() => slide(1)} className="absolute top-1/2 right-0 z-10 -translate-y-1/2 opacity-50 hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                    <path d="M9 5 L16 12 L9 19" />
                  </svg>
                </button>
              </>
            ) : null}
            <ul
              ref={scroller}
              className="flex gap-3 overflow-x-auto scroll-smooth px-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {visible.map((artist) => (
                <li key={artist.slug}>
                  <ArtistCard artist={artist} open={Boolean(data?.open)} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-3 py-2 text-xs uppercase tracking-[0.16em] ${active ? "bg-charcoal text-white" : "border border-charcoal/20"}`}
    >
      {children}
    </button>
  );
}
