"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "@/lib/api";

export default function CityAskForm() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [searching, setSearching] = useState(false);
  const [form, setForm] = useState({ location: "", country: "", firstName: "", reason: "", website: "" });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  useEffect(() => {
    const name = query.trim();
    if (selected || name.length < 2) {
      setResults([]);
      setSearching(false);
      return undefined;
    }
    const handle = setTimeout(async () => {
      setSearching(true);
      setMessage("");
      try {
        const response = await fetch(`/api/v1/road/asks/search?q=${encodeURIComponent(name)}`, {
          headers: { Accept: "application/json" },
        });
        const body = await response.json();
        if (!response.ok || body.success === false) {
          throw new Error(body.message || "Spotify could not be searched.");
        }
        setResults(body.data || []);
      } catch (error) {
        setResults([]);
        setMessage(error.message);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(handle);
  }, [query, selected]);

  async function submit(event) {
    event.preventDefault();
    if (!selected) {
      setStatus("error");
      setMessage("Choose an artist from the Spotify search.");
      return;
    }
    setStatus("submitting");
    setMessage("");
    try {
      const result = await postJson("/api/v1/road/asks", {
        spotifyArtistId: selected.id,
        ...form,
      });
      router.push(result.data.path);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <form onSubmit={submit} className="grid max-w-xl gap-4">
      <div className="h-0 overflow-hidden" aria-hidden="true">
        <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-[0.18em]" htmlFor="artist-search">
          Artist on Spotify
        </label>
        {selected ? (
          <div className="mt-2 flex items-center gap-3 border border-charcoal/30 px-3 py-3">
            {selected.imageUrl ? <img src={selected.imageUrl} alt="" className="h-12 w-12 object-cover" /> : null}
            <p className="flex-1 text-base">{selected.name}</p>
            <button
              type="button"
              onClick={() => { setSelected(null); setQuery(""); }}
              className="text-xs uppercase tracking-[0.14em] underline"
            >
              Change
            </button>
          </div>
        ) : (
          <>
            <input
              id="artist-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Spotify"
              autoComplete="off"
              className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
            />
            {searching ? <p className="mt-2 text-sm text-muted">Searching Spotify</p> : null}
            {results.length ? (
              <ul className="mt-2 border border-charcoal/15">
                {results.map((artist) => (
                  <li key={artist.id} className="border-t border-charcoal/10 first:border-t-0">
                    <button
                      type="button"
                      onClick={() => setSelected(artist)}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-charcoal/5"
                    >
                      {artist.imageUrl ? <img src={artist.imageUrl} alt="" className="h-10 w-10 object-cover" /> : null}
                      <span>{artist.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        )}
      </div>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Location
        <input name="location" required value={form.location} onChange={update} placeholder="Quedlinburg" className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Country
        <input name="country" required value={form.country} onChange={update} placeholder="Germany" className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Your first name
        <input name="firstName" required value={form.firstName} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Why do you want to see them?
        <textarea name="reason" required minLength={8} maxLength={400} value={form.reason} onChange={update} rows={4} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      {message ? <p className="text-sm text-plum" role="alert">{message}</p> : null}
      <button type="submit" disabled={status === "submitting"} className="justify-self-start bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-60">
        {status === "submitting" ? "Saving" : "Send the ask"}
      </button>
    </form>
  );
}
