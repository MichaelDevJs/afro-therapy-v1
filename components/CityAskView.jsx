"use client";

import { useState } from "react";
import { postJson } from "@/lib/api";
import { site } from "@/lib/site";

export default function CityAskView({ ask }) {
  const [names, setNames] = useState(ask.names || []);
  const [firstName, setFirstName] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const link = `${site.url}/want/${ask.id}`;

  async function join(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const result = await postJson(`/api/v1/road/asks/${ask.id}/names`, { firstName, website });
      setNames(result.data.names || []);
      setFirstName("");
      setMessage("Your name is on this ask. The lineup is still in review.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    const place = [ask.location || ask.city, ask.country].filter(Boolean).join(", ");
    const text = `${place} wants to see ${ask.artistName}.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: ask.artistName, text, url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setMessage("Link copied.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        setMessage("The link could not be shared.");
      }
    }
  }

  const place = [ask.location || ask.city, ask.country].filter(Boolean).join(", ");

  return (
    <div className="mx-auto grid max-w-3xl gap-8 px-5 py-14">
      <div className="flex items-center gap-5">
        {ask.imageUrl ? <img src={ask.imageUrl} alt="" className="h-24 w-24 object-cover" /> : null}
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-lilac">{place}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-6xl">{ask.artistName}</h1>
          <p className="mt-3 max-w-xl text-sm text-muted">People in {ask.location || ask.city} want to see this artist. We review the ask and decide if they appear on the lineup.</p>
          {ask.reason ? <p className="mt-3 max-w-xl text-sm">{ask.reason}</p> : null}
        </div>
      </div>
      <p>
        <a href={ask.spotifyUrl} className="text-xs uppercase tracking-[0.16em] underline underline-offset-4">On Spotify</a>
      </p>
      <div>
        <h2 className="text-xs uppercase tracking-[0.18em]">Names</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {names.map((name, index) => (
            <li key={`${name}-${index}`} className="border border-charcoal/15 px-3 py-2 text-sm">{name}</li>
          ))}
        </ul>
      </div>
      <form onSubmit={join} className="grid max-w-md gap-3">
        <div className="h-0 overflow-hidden" aria-hidden="true">
          <input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
        </div>
        <label className="text-xs uppercase tracking-[0.18em]">
          Your first name
          <input required value={firstName} onChange={(event) => setFirstName(event.target.value)} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={busy} className="bg-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em] text-white disabled:opacity-60">Count me in</button>
          <button type="button" onClick={share} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em]">Share</button>
        </div>
        {message ? <p className="text-sm" role="status">{message}</p> : null}
      </form>
    </div>
  );
}
