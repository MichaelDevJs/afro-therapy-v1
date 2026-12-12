"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import CommunityChoices from "@/components/CommunityChoices";
import PlaylistCard from "@/components/music/PlaylistCard";
import SessionCard from "@/components/music/SessionCard";
import { adminRequest } from "@/lib/admin";
import { communities, communityLabel } from "@/lib/communities";
import {
  mediaSrc,
  musicCountries,
  playlistIsLive,
  presentPlaylist,
  presentSession,
  sessionIsLive,
} from "@/lib/music";

const emptyArtist = { name: "", link: "" };

function emptyPlaylist() {
  return {
    id: null,
    title: "",
    description: "",
    communityId: "west-therapy",
    spotifyUrl: "",
    coverStorageName: "",
    coverUrl: "",
    featured: false,
    status: "DRAFT",
    artists: [{ ...emptyArtist }],
  };
}

function emptySession() {
  return {
    id: null,
    sessionNumber: "",
    title: "",
    djName: "",
    djLink: "",
    communityIds: [],
    countryCode: "DE",
    thumbnailStorageName: "",
    thumbnailUrl: "",
    youtubeUrl: "",
    duration: "",
    tracklist: "",
    recordedOn: "",
    publicationDate: "",
    djPermission: "PENDING",
    rightsStatus: "PENDING",
    featured: false,
    status: "DRAFT",
  };
}

function toPlaylistDraft(playlist) {
  return {
    id: playlist.id,
    title: playlist.title || "",
    description: playlist.description || "",
    communityId: playlist.communityId || "west-therapy",
    spotifyUrl: playlist.spotifyUrl || "",
    coverStorageName: playlist.coverStorageName || "",
    coverUrl: playlist.coverUrl || "",
    featured: Boolean(playlist.featured),
    status: playlist.status || "DRAFT",
    artists: playlist.artists?.length
      ? playlist.artists.map((artist) => ({ name: artist.name || "", link: artist.link || "" }))
      : [{ ...emptyArtist }],
  };
}

function toSessionDraft(session) {
  return {
    id: session.id,
    sessionNumber: session.sessionNumber == null ? "" : String(session.sessionNumber),
    title: session.title || "",
    djName: session.dj?.name || "",
    djLink: session.dj?.link || "",
    communityIds: session.communityIds || [],
    countryCode: session.countryCode || "DE",
    thumbnailStorageName: session.thumbnailStorageName || "",
    thumbnailUrl: session.thumbnailUrl || "",
    youtubeUrl: session.youtubeUrl || "",
    duration: session.duration || "",
    tracklist: session.tracklist || "",
    recordedOn: session.recordedOn || "",
    publicationDate: session.publicationDate || "",
    djPermission: session.djPermission || "PENDING",
    rightsStatus: session.rightsStatus || "PENDING",
    featured: Boolean(session.featured),
    status: session.status || "DRAFT",
  };
}

export default function MusicDesk({ token, onUnauthorized }) {
  const [playlists, setPlaylists] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [kind, setKind] = useState(null);
  const [draft, setDraft] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [playlistBody, sessionBody, profileBody] = await Promise.all([
          adminRequest("/api/v1/admin/music/playlists", token),
          adminRequest("/api/v1/admin/music/sessions", token),
          adminRequest("/api/v1/admin/music/profiles", token),
        ]);
        if (!cancelled) {
          setPlaylists(playlistBody.data || []);
          setSessions(sessionBody.data || []);
          setProfiles(profileBody.data || []);
        }
      } catch (loadError) {
        if (cancelled) {
          return;
        }
        if (loadError.status === 401) {
          onUnauthorized();
          return;
        }
        setError(loadError.message);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [token, refresh, onUnauthorized]);

  function fail(reason) {
    if (reason.status === 401) {
      onUnauthorized();
      return;
    }
    setError(reason.message);
  }

  function openPlaylist(playlist) {
    setKind("playlist");
    setDraft(playlist ? toPlaylistDraft(playlist) : emptyPlaylist());
    setMessage("");
    setError("");
  }

  function openSession(session) {
    setKind("session");
    setDraft(session ? toSessionDraft(session) : emptySession());
    setMessage("");
    setError("");
  }

  function update(event) {
    const { name, value, type, checked } = event.target;
    setDraft((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  async function upload(file, imageKey, urlKey) {
    if (!file) {
      return;
    }
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const saved = await adminRequest("/api/v1/admin/media", token, { method: "POST", body });
      setDraft((current) => ({
        ...current,
        [imageKey]: saved.data.storageName,
        [urlKey]: saved.data.url,
      }));
      setMessage("Image saved. Save the record to keep it.");
    } catch (uploadError) {
      fail(uploadError);
    } finally {
      setBusy(false);
    }
  }

  async function savePlaylist(action) {
    setBusy(true);
    setMessage("");
    setError("");
    const payload = {
      title: draft.title,
      description: draft.description,
      communityId: draft.communityId,
      spotifyUrl: draft.spotifyUrl,
      coverStorageName: draft.coverStorageName || null,
      featured: draft.featured,
      artists: draft.artists.filter((artist) => artist.name.trim()),
    };
    try {
      const path = draft.id ? `/api/v1/admin/music/playlists/${draft.id}` : "/api/v1/admin/music/playlists";
      const saved = await adminRequest(path, token, {
        method: draft.id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      let current = saved.data;
      setDraft(toPlaylistDraft(current));
      let note = saved.message;
      if (action) {
        const acted = await adminRequest(`/api/v1/admin/music/playlists/${current.id}/${action}`, token, { method: "POST" });
        current = acted.data;
        setDraft(toPlaylistDraft(current));
        note = acted.message;
      }
      setMessage(note);
      setRefresh((value) => value + 1);
    } catch (saveError) {
      fail(saveError);
    } finally {
      setBusy(false);
    }
  }

  async function saveSession(action) {
    const sessionNumber = Number(draft.sessionNumber);
    if (!Number.isInteger(sessionNumber) || sessionNumber < 1) {
      setError("Enter a session number.");
      return;
    }
    setBusy(true);
    setMessage("");
    setError("");
    const payload = {
      sessionNumber,
      title: draft.title,
      djName: draft.djName,
      djLink: draft.djLink,
      communityIds: draft.communityIds,
      countryCode: draft.countryCode,
      thumbnailStorageName: draft.thumbnailStorageName || null,
      youtubeUrl: draft.youtubeUrl,
      duration: draft.duration,
      tracklist: draft.tracklist,
      recordedOn: draft.recordedOn || null,
      publicationDate: draft.publicationDate || null,
      djPermission: draft.djPermission,
      rightsStatus: draft.rightsStatus,
      featured: draft.featured,
    };
    try {
      const path = draft.id ? `/api/v1/admin/music/sessions/${draft.id}` : "/api/v1/admin/music/sessions";
      const saved = await adminRequest(path, token, {
        method: draft.id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      let current = saved.data;
      setDraft(toSessionDraft(current));
      let note = saved.message;
      if (action) {
        const acted = await adminRequest(`/api/v1/admin/music/sessions/${current.id}/${action}`, token, { method: "POST" });
        current = acted.data;
        setDraft(toSessionDraft(current));
        note = acted.message;
      }
      setMessage(note);
      setRefresh((value) => value + 1);
    } catch (saveError) {
      fail(saveError);
    } finally {
      setBusy(false);
    }
  }

  function knownLink(name, role) {
    const match = profiles.find(
      (profile) => profile.role === role && profile.name.toLowerCase() === name.trim().toLowerCase(),
    );
    return match?.link || "";
  }

  return (
    <div>
      <h1 className="font-display text-6xl leading-none text-plum">Music & Sessions</h1>
      <p className="mt-4 max-w-2xl">
        Playlists and DJ sessions. Paste the Spotify or YouTube link. Audio is not uploaded here. A session can go live only when the DJ has granted publication and the music rights are cleared.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => openPlaylist(null)} className="bg-plum px-4 py-3 text-xs uppercase tracking-[0.16em] text-paper">
          New playlist
        </button>
        <button type="button" onClick={() => openSession(null)} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em]">
          New DJ session
        </button>
      </div>
      {error ? <p className="mt-4 text-sm text-plum" role="alert">{error}</p> : null}
      {message ? <p className="mt-4 text-sm" role="status">{message}</p> : null}

      <section className="mt-10">
        <h2 className="font-display text-4xl text-plum">Playlists</h2>
        <Rows
          empty="No playlists yet."
          columns={["Title", "Community", "Status", "Featured"]}
          rows={playlists.map((playlist) => ({
            id: playlist.id,
            cells: [playlist.title, communityLabel(playlist.communityId), labelStatus(playlist.status), playlist.featured ? "Yes" : "No"],
            onEdit: () => openPlaylist(playlist),
          }))}
        />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-4xl text-plum">DJ sessions</h2>
        <Rows
          empty="No DJ sessions yet."
          columns={["No.", "Title", "DJ", "Status", "Permission", "Rights"]}
          rows={sessions.map((session) => ({
            id: session.id,
            cells: [
              String(session.sessionNumber),
              session.title,
              session.dj?.name || "—",
              labelStatus(session.status),
              labelStatus(session.djPermission),
              labelStatus(session.rightsStatus),
            ],
            onEdit: () => openSession(session),
          }))}
        />
      </section>

      {kind === "playlist" && draft ? (
        <PlaylistEditor
          draft={draft}
          busy={busy}
          profiles={profiles}
          onChange={update}
          onArtists={(artists) => setDraft((current) => ({ ...current, artists }))}
          onUpload={(file) => upload(file, "coverStorageName", "coverUrl")}
          onSave={savePlaylist}
          onClose={() => setKind(null)}
          knownLink={knownLink}
        />
      ) : null}
      {kind === "session" && draft ? (
        <SessionEditor
          draft={draft}
          busy={busy}
          profiles={profiles}
          onChange={update}
          onCommunities={(communityIds) => setDraft((current) => ({ ...current, communityIds }))}
          onUpload={(file) => upload(file, "thumbnailStorageName", "thumbnailUrl")}
          onSave={saveSession}
          onClose={() => setKind(null)}
          onDjBlur={() => {
            setDraft((current) => ({
              ...current,
              djLink: current.djLink || knownLink(current.djName, "DJ"),
            }));
          }}
        />
      ) : null}
    </div>
  );
}

function PlaylistEditor({ draft, busy, profiles, onChange, onArtists, onUpload, onSave, onClose, knownLink }) {
  const live = playlistIsLive(draft);
  return (
    <form
      className="mt-12 border border-plum/30 bg-cream p-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-4xl text-plum">{draft.id ? "Edit playlist" : "New playlist"}</h2>
        <button type="button" onClick={onClose} className="text-xs uppercase tracking-[0.16em] underline">
          Close
        </button>
      </div>
      <p className="mt-3 text-sm">Publication status: {labelStatus(draft.status)}. {live ? "Live on the public site." : "Preview. This is not on the public site."}</p>
      <div className="mt-6 grid gap-4">
        <Field label="Title" name="title" value={draft.title} onChange={onChange} required />
        <label className="block text-xs uppercase tracking-[0.18em]">
          Cover artwork
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="mt-2 block w-full text-base normal-case tracking-normal"
            onChange={(event) => onUpload(event.target.files?.[0])}
          />
        </label>
        {mediaSrc(draft.coverUrl) ? (
          <Image src={draft.coverUrl} alt="" width={160} height={160} unoptimized className="h-40 w-40 object-cover" />
        ) : null}
        <label className="block text-xs uppercase tracking-[0.18em]">
          Associated musical community
          <select name="communityId" value={draft.communityId} onChange={onChange} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal">
            {communities.map((community) => (
              <option key={community.id} value={community.id}>
                {communityLabel(community.id)}
              </option>
            ))}
          </select>
        </label>
        <Field label="Spotify URL" name="spotifyUrl" value={draft.spotifyUrl} onChange={onChange} />
        <label className="block text-xs uppercase tracking-[0.18em]">
          Description
          <textarea name="description" value={draft.description} onChange={onChange} rows={4} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
        </label>
        <fieldset>
          <legend className="text-xs uppercase tracking-[0.18em]">Featured artists</legend>
          <p className="mt-2 text-sm normal-case tracking-normal">Names are shared. A link saved here updates that artist everywhere.</p>
          <div className="mt-3 grid gap-3">
            {draft.artists.map((artist, index) => (
              <div key={index} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <input
                  value={artist.name}
                  list="artist-names"
                  aria-label={`Artist ${index + 1} name`}
                  onChange={(event) => {
                    const artists = draft.artists.slice();
                    artists[index] = { ...artist, name: event.target.value };
                    onArtists(artists);
                  }}
                  onBlur={() => {
                    if (artist.link) {
                      return;
                    }
                    const link = knownLink(artist.name, "ARTIST");
                    if (!link) {
                      return;
                    }
                    const artists = draft.artists.slice();
                    artists[index] = { ...artist, link };
                    onArtists(artists);
                  }}
                  className="border border-charcoal/30 bg-paper px-3 py-3"
                />
                <input
                  value={artist.link}
                  aria-label={`Artist ${index + 1} link`}
                  placeholder="https://"
                  onChange={(event) => {
                    const artists = draft.artists.slice();
                    artists[index] = { ...artist, link: event.target.value };
                    onArtists(artists);
                  }}
                  className="border border-charcoal/30 bg-paper px-3 py-3"
                />
                <button
                  type="button"
                  className="text-xs uppercase tracking-[0.14em]"
                  onClick={() => onArtists(draft.artists.filter((_, item) => item !== index))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <datalist id="artist-names">
            {profiles.filter((profile) => profile.role === "ARTIST").map((profile) => (
              <option key={profile.id} value={profile.name} />
            ))}
          </datalist>
          <button type="button" className="mt-3 text-xs uppercase tracking-[0.16em] underline" onClick={() => onArtists([...draft.artists, { ...emptyArtist }])}>
            Add artist
          </button>
        </fieldset>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="featured" checked={draft.featured} onChange={onChange} />
          Featured
        </label>
      </div>
      <Actions busy={busy} status={draft.status} onSave={onSave} />
      <div className="mt-8">
        <PlaylistCard playlist={presentPlaylist(draft)} heading="h3" />
      </div>
    </form>
  );
}

function SessionEditor({ draft, busy, profiles, onChange, onCommunities, onUpload, onSave, onClose, onDjBlur }) {
  const live = sessionIsLive(draft);
  return (
    <form
      className="mt-12 border border-plum/30 bg-cream p-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-4xl text-plum">{draft.id ? "Edit DJ session" : "New DJ session"}</h2>
        <button type="button" onClick={onClose} className="text-xs uppercase tracking-[0.16em] underline">
          Close
        </button>
      </div>
      <p className="mt-3 text-sm">Publication status: {labelStatus(draft.status)}. {live ? "Live on the public site." : "Preview. This is not on the public site."}</p>
      <div className="mt-6 grid gap-4">
        <Field label="Session number" name="sessionNumber" value={draft.sessionNumber} onChange={onChange} type="number" required />
        <Field label="Title" name="title" value={draft.title} onChange={onChange} required />
        <Field label="DJ profile" name="djName" value={draft.djName} onChange={onChange} list="dj-names" onBlur={onDjBlur} required />
        <datalist id="dj-names">
          {profiles.filter((profile) => profile.role === "DJ").map((profile) => (
            <option key={profile.id} value={profile.name} />
          ))}
        </datalist>
        <Field label="DJ link" name="djLink" value={draft.djLink} onChange={onChange} optional />
        <p className="text-sm">The DJ name is shared. Saving a link updates that profile on every session that uses it.</p>
        <CommunityChoices selected={draft.communityIds} onToggle={(id) => {
          const communityIds = draft.communityIds.includes(id)
            ? draft.communityIds.filter((item) => item !== id)
            : [...draft.communityIds, id];
          onCommunities(communityIds);
        }} legend="Associated musical communities" />
        <label className="block text-xs uppercase tracking-[0.18em]">
          Country flag
          <select name="countryCode" value={draft.countryCode} onChange={onChange} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal">
            {musicCountries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs uppercase tracking-[0.18em]">
          Thumbnail
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="mt-2 block w-full text-base normal-case tracking-normal"
            onChange={(event) => onUpload(event.target.files?.[0])}
          />
        </label>
        {mediaSrc(draft.thumbnailUrl) ? (
          <Image src={draft.thumbnailUrl} alt="" width={240} height={135} unoptimized className="aspect-video w-60 object-cover" />
        ) : null}
        <Field label="YouTube URL" name="youtubeUrl" value={draft.youtubeUrl} onChange={onChange} />
        <Field label="Duration" name="duration" value={draft.duration} onChange={onChange} placeholder="1:12:04" />
        <label className="block text-xs uppercase tracking-[0.18em]">
          Tracklist
          <textarea name="tracklist" value={draft.tracklist} onChange={onChange} rows={6} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Recording date" name="recordedOn" type="date" value={draft.recordedOn} onChange={onChange} />
          <Field label="Publication date" name="publicationDate" type="date" value={draft.publicationDate} onChange={onChange} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="DJ publication permission" name="djPermission" value={draft.djPermission} onChange={onChange} options={[["PENDING", "Pending"], ["GRANTED", "Granted"], ["DENIED", "Denied"]]} />
          <Select label="Music rights clearance" name="rightsStatus" value={draft.rightsStatus} onChange={onChange} options={[["PENDING", "Pending"], ["CLEARED", "Cleared"], ["DENIED", "Denied"]]} />
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="featured" checked={draft.featured} onChange={onChange} />
          Featured
        </label>
      </div>
      <Actions busy={busy} status={draft.status} onSave={onSave} />
      <div className="mt-8">
        <SessionCard session={presentSession(draft)} heading="h3" />
      </div>
    </form>
  );
}

function Actions({ busy, status, onSave }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button type="submit" disabled={busy} className="bg-plum px-4 py-3 text-xs uppercase tracking-[0.16em] text-paper disabled:opacity-60">
        Save
      </button>
      {status !== "PUBLISHED" ? (
        <button type="button" disabled={busy} onClick={() => onSave("publish")} className="border border-plum px-4 py-3 text-xs uppercase tracking-[0.16em] text-plum disabled:opacity-60">
          Publish
        </button>
      ) : (
        <button type="button" disabled={busy} onClick={() => onSave("unpublish")} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em] disabled:opacity-60">
          Unpublish
        </button>
      )}
      {status !== "ARCHIVED" ? (
        <button type="button" disabled={busy} onClick={() => onSave("archive")} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em] disabled:opacity-60">
          Archive
        </button>
      ) : (
        <button type="button" disabled={busy} onClick={() => onSave("restore")} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em] disabled:opacity-60">
          Restore to draft
        </button>
      )}
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text", required = false, optional = false, list, onBlur, placeholder }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      {optional ? <span className="normal-case tracking-normal text-charcoal/60"> — optional</span> : null}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        list={list}
        placeholder={placeholder}
        className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
      />
    </label>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <select name={name} value={value} onChange={onChange} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal">
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

function Rows({ columns, rows, empty }) {
  if (rows.length === 0) {
    return <p className="mt-3">{empty}</p>;
  }
  return (
    <div className="mt-4 overflow-x-auto border border-charcoal/20">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-cream">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-3 py-3 text-xs uppercase tracking-[0.14em]">{column}</th>
            ))}
            <th className="px-3 py-3 text-xs uppercase tracking-[0.14em]"> </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-charcoal/15 align-top">
              {row.cells.map((cell, index) => (
                <td key={index} className="px-3 py-3">{cell}</td>
              ))}
              <td className="px-3 py-3">
                <button type="button" onClick={row.onEdit} className="text-xs uppercase tracking-[0.14em] underline">
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function labelStatus(value) {
  const labels = {
    DRAFT: "Draft",
    PUBLISHED: "Published",
    UNPUBLISHED: "Unpublished",
    ARCHIVED: "Archived",
    PENDING: "Pending",
    GRANTED: "Granted",
    DENIED: "Denied",
    CLEARED: "Cleared",
  };
  return labels[value] || value || "—";
}
