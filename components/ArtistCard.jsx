"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { site } from "@/lib/site";

export default function ArtistCard({ artist, open = false, voteHref }) {
  const votes = Number(artist.votes) || 0;
  const goal = Number(artist.voteGoal) || 0;
  const progress = goal > 0 ? Math.min(100, (votes / goal) * 100) : 0;
  const links = artist.links || [];
  const [note, setNote] = useState("");
  const destination = voteHref || `/vote/artist/${artist.slug}`;

  async function share() {
    const url = `${site.url}/vote/artist/${artist.slug}`;
    const text = `Vote for ${artist.name}. A vote is not a booking.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: artist.name, text, url });
      } else {
        await navigator.clipboard.writeText(url);
        setNote("Link copied.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        setNote("The link could not be shared.");
      }
    }
  }

  return (
    <article className="flex w-64 shrink-0 flex-col rounded-2xl bg-[#141414] px-6 pb-6 pt-8 text-center text-white">
      <Portrait src={artist.imageUrl} className="mx-auto h-36 w-36 rounded-full object-cover" label={artist.name} />
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{artist.name}</h3>
      <p className="mt-4 text-sm font-semibold text-lilac">Votes</p>
      <p className="mt-1 text-sm">{votes.toLocaleString("en-GB")}</p>
      {goal > 0 ? (
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15"
          role="progressbar"
          aria-label="Vote progress"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={Math.min(votes, goal)}
        >
          <div className="h-full rounded-full bg-lilac" style={{ width: `${progress}%` }} />
        </div>
      ) : null}
      <FaceRow faces={artist.faces} />
      {links.length ? (
        <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noreferrer" className="text-lilac">{link.label}</a>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-8 flex items-center justify-between text-sm">
        <button type="button" onClick={share} className="text-white/70">Share</button>
        {open ? (
          <Link href={destination} className="font-semibold text-lilac">Vote</Link>
        ) : (
          <span className="text-white/45">Closed</span>
        )}
      </div>
      {note ? <p className="mt-3 text-xs text-white/70" role="status">{note}</p> : null}
    </article>
  );
}

function FaceRow({ faces }) {
  const shown = (faces || []).slice(0, 5);
  if (!shown.length) {
    return null;
  }
  return (
    <ul className="mt-4 flex justify-center -space-x-2" aria-label="Social proof">
      {shown.map((face) => (
        <li key={face.id}>
          <Portrait src={face.imageUrl} className="h-7 w-7 rounded-full border border-[#141414] object-cover" label={face.name || "Supporter"} />
        </li>
      ))}
    </ul>
  );
}

function Portrait({ src, className, label = "" }) {
  const [failed, setFailed] = useState(false);
  const size = className.includes("h-7") ? 16 : 72;
  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-[#2a2a2a] ${className}`} title={label}>
        <BrandLogo mark="symbol" tone="onDark" size={size} label="" />
      </div>
    );
  }
  return <img src={src} alt={label} className={className} onError={() => setFailed(true)} />;
}
