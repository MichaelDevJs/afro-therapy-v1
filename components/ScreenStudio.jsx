"use client";

import { useEffect, useState } from "react";
import LiveScreen from "@/components/LiveScreen";

const CHANNELS = [
  { id: "WEBSITE_HERO", label: "Website homepage" },
  { id: "STAGE_SCREEN", label: "Stage screen" },
  { id: "VENUE_SCREEN", label: "Venue screen" },
  { id: "SPONSOR_SCREEN", label: "Sponsor screen" },
  { id: "PROMOTIONAL_SCREEN", label: "Promotional screen" },
];
const KINDS = ["IMAGE", "VIDEO", "TEXT", "COUNTDOWN", "ANNOUNCEMENT", "VOTING", "WRISTBAND", "SPONSOR", "BRAND", "RECRUITMENT"];

const blankSlide = {
  kind: "ANNOUNCEMENT",
  headline: "",
  description: "",
  overlay: "",
  ctaLabel: "",
  ctaHref: "",
  background: "#111111",
  mediaPosition: "COVER",
  durationMs: 8000,
  transition: "FADE",
  publishAt: "",
  unpublishAt: "",
  countdownAt: "",
  desktopAssetId: "",
  mobileAssetId: "",
  stillAssetId: "",
  showWordmark: true,
  showSymbol: false,
  status: "PUBLISHED",
};

function toLocal(value) {
  if (!value) {
    return "";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function toIso(value) {
  if (!value) {
    return "";
  }
  return new Date(value).toISOString();
}

async function desk(path, token, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body && typeof options.body === "string" ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (response.status === 401) {
    const error = new Error("Sign in again.");
    error.status = 401;
    throw error;
  }
  if (response.status === 204) {
    return null;
  }
  const type = response.headers.get("content-type") || "";
  if (!type.includes("json")) {
    if (!response.ok) {
      throw new Error("The screen could not be saved.");
    }
    return response.blob();
  }
  const body = await response.json();
  if (!response.ok || body.success === false) {
    throw new Error(body.message || "The screen could not be saved.");
  }
  return body.data;
}

export default function ScreenStudio({ token, onUnauthorized }) {
  const [playlists, setPlaylists] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState(blankSlide);
  const [editing, setEditing] = useState("");
  const [name, setName] = useState("Homepage");
  const [channel, setChannel] = useState("WEBSITE_HERO");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(null);
  const [frame, setFrame] = useState("desktop");

  function fail(error) {
    if (error.status === 401) {
      onUnauthorized();
      return;
    }
    setMessage(error.message);
  }

  async function loadLists() {
    setPlaylists(await desk("/api/v1/admin/screen/playlists", token));
  }

  async function openPlaylist(id) {
    const next = await desk(`/api/v1/admin/screen/playlists/${id}`, token);
    setSelected(id);
    setDetail(next);
    setName(next.name);
    setChannel(next.channel);
    setPreview(null);
  }

  useEffect(() => {
    loadLists().catch(fail);
  }, [token]);

  function setField(event) {
    const { name: field, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [field]: type === "checkbox" ? checked : value }));
  }

  function editSlide(slide) {
    setEditing(slide.id);
    setForm({
      ...blankSlide,
      ...slide,
      mediaPosition: slide.position || "COVER",
      desktopAssetId: slide.desktopAssetId || "",
      mobileAssetId: slide.mobileAssetId || "",
      stillAssetId: slide.stillAssetId || "",
      publishAt: toLocal(slide.publishAt),
      unpublishAt: toLocal(slide.unpublishAt),
      countdownAt: toLocal(slide.countdownAt),
      headline: slide.headline || "",
      description: slide.description || "",
      overlay: slide.overlay || "",
      ctaLabel: slide.ctaLabel || "",
      ctaHref: slide.ctaHref || "",
    });
  }

  async function savePlaylist(status) {
    setMessage("");
    try {
      if (!selected) {
        const created = await desk("/api/v1/admin/screen/playlists", token, {
          method: "POST",
          body: JSON.stringify({ name, channel }),
        });
        await loadLists();
        await openPlaylist(created.id);
        setMessage("Draft playlist saved.");
        return;
      }
      await desk(`/api/v1/admin/screen/playlists/${selected}`, token, {
        method: "POST",
        body: JSON.stringify({ name, channel, status }),
      });
      if (status === "PUBLISHED") {
        for (const slide of detail?.slides || []) {
          if (slide.status !== "PUBLISHED") {
            await desk(`/api/v1/admin/screen/slides/${slide.id}/status`, token, {
              method: "POST",
              body: JSON.stringify({ status: "PUBLISHED" }),
            });
          }
        }
      }
      await loadLists();
      await openPlaylist(selected);
      setMessage(status === "PUBLISHED"
        ? channel === "WEBSITE_HERO"
          ? "Published. Refresh the homepage to see these slides."
          : "Published. Other playlists on this channel are drafts."
        : "Saved as a draft. The homepage will not show it.");
    } catch (error) {
      fail(error);
    }
  }

  async function upload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }
    setMessage("");
    try {
      let playlistId = selected;
      const playlistName = name.trim() || (channel === "WEBSITE_HERO" ? "Homepage" : "Screen");
      if (!playlistId) {
        const created = await desk("/api/v1/admin/screen/playlists", token, {
          method: "POST",
          body: JSON.stringify({ name: playlistName, channel }),
        });
        playlistId = created.id;
      }
      const body = new FormData();
      body.append("file", file);
      const asset = await desk("/api/v1/admin/screen/media", token, { method: "POST", body });
      await desk("/api/v1/admin/screen/slides", token, {
        method: "POST",
        body: JSON.stringify({
          ...blankSlide,
          playlistId,
          kind: asset.kind === "VIDEO" ? "VIDEO" : "IMAGE",
          status: "PUBLISHED",
          desktopAssetId: asset.id,
          headline: "",
          description: "",
          ctaLabel: "",
          ctaHref: "",
        }),
      });
      if (channel === "WEBSITE_HERO") {
        await desk(`/api/v1/admin/screen/playlists/${playlistId}`, token, {
          method: "POST",
          body: JSON.stringify({ name: playlistName, channel, status: "PUBLISHED" }),
        });
      }
      await loadLists();
      await openPlaylist(playlistId);
      setMessage(channel === "WEBSITE_HERO"
        ? "Slide added. Refresh the homepage to see it. Add a button below if it should send people somewhere."
        : "Slide added. Publish this playlist when that screen should show it.");
    } catch (error) {
      fail(error);
    }
  }

  async function saveSlide(event) {
    event.preventDefault();
    if (!selected) {
      setMessage("Create a playlist first, or upload a file to start one.");
      return;
    }
    if (Boolean(form.ctaLabel.trim()) !== Boolean(form.ctaHref.trim())) {
      setMessage("A button needs both a label and a link.");
      return;
    }
    setMessage("");
    const payload = {
      ...form,
      playlistId: selected,
      durationMs: Number(form.durationMs) || 8000,
      publishAt: toIso(form.publishAt),
      unpublishAt: toIso(form.unpublishAt),
      countdownAt: toIso(form.countdownAt),
    };
    try {
      const path = editing ? `/api/v1/admin/screen/slides/${editing}` : "/api/v1/admin/screen/slides";
      await desk(path, token, { method: "POST", body: JSON.stringify(payload) });
      if (channel === "WEBSITE_HERO" && payload.status === "PUBLISHED" && detail?.status !== "PUBLISHED") {
        await desk(`/api/v1/admin/screen/playlists/${selected}`, token, {
          method: "POST",
          body: JSON.stringify({ name: name.trim() || "Homepage", channel, status: "PUBLISHED" }),
        });
      }
      setForm(blankSlide);
      setEditing("");
      await loadLists();
      await openPlaylist(selected);
      setMessage(channel === "WEBSITE_HERO" && payload.status === "PUBLISHED"
        ? "Slide saved. Refresh the homepage to see it."
        : "Slide saved. Hidden slides stay off the homepage.");
    } catch (error) {
      fail(error);
    }
  }

  async function move(slide, direction) {
    const rows = [...(detail?.slides || [])];
    const index = rows.findIndex((row) => row.id === slide.id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= rows.length) {
      return;
    }
    const [item] = rows.splice(index, 1);
    rows.splice(next, 0, item);
    try {
      const updated = await desk(`/api/v1/admin/screen/playlists/${selected}/reorder`, token, {
        method: "POST",
        body: JSON.stringify({ slideIds: rows.map((row) => row.id) }),
      });
      setDetail(updated);
    } catch (error) {
      fail(error);
    }
  }

  async function showPreview() {
    if (!detail) {
      return;
    }
    const urls = {};
    const ids = new Set();
    (detail.slides || []).forEach((slide) => {
      [slide.desktopAssetId, slide.mobileAssetId, slide.stillAssetId].forEach((id) => {
        if (id) {
          ids.add(id);
        }
      });
    });
    await Promise.all([...ids].map(async (id) => {
      const blob = await desk(`/api/v1/admin/screen/media/${id}`, token);
      urls[id] = URL.createObjectURL(blob);
    }));
    const slides = (detail.slides || []).map((slide) => ({
      ...slide,
      position: slide.position,
      desktop: urls[slide.desktopAssetId] ? { url: urls[slide.desktopAssetId], kind: kindOf(detail.assets, slide.desktopAssetId) } : null,
      mobile: urls[slide.mobileAssetId] ? { url: urls[slide.mobileAssetId], kind: kindOf(detail.assets, slide.mobileAssetId) } : null,
      still: urls[slide.stillAssetId] ? { url: urls[slide.stillAssetId], kind: kindOf(detail.assets, slide.stillAssetId) } : null,
    }));
    setPreview({ channel, slides });
  }

  const assets = detail?.assets || [];

  return (
    <div>
      <h1 className="font-display text-6xl leading-none text-plum">Screen Studio</h1>
      <p className="mt-4 max-w-2xl text-sm">This is the homepage carousel. Upload an image or video and it becomes a slide. Add a headline and a button when the slide should send people somewhere. Only the published Website homepage playlist appears at the top of the site. Stage, venue, sponsor and promotional screens stay on their own displays.</p>
      {message ? <p className="mt-4 text-sm text-plum">{message}</p> : null}
      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <div>
          <ul className="space-y-2">
            {playlists.map((playlist) => (
              <li key={playlist.id}>
                <button type="button" onClick={() => openPlaylist(playlist.id).catch(fail)} className={`w-full border px-3 py-2 text-left text-sm ${selected === playlist.id ? "border-charcoal" : "border-charcoal/20"}`}>
                  {playlist.name}
                  <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted">{channelLabel(playlist.channel)} · {playlist.status === "PUBLISHED" ? "Live" : "Draft"}</span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="mt-4 text-xs uppercase tracking-[0.14em] underline" onClick={() => { setSelected(null); setDetail(null); setPreview(null); setName("New playlist"); }}>
            New playlist
          </button>
        </div>
        <div>
          <div className="grid gap-3 md:grid-cols-[1fr_16rem_auto_auto]">
            <input value={name} onChange={(event) => setName(event.target.value)} className="border border-charcoal/30 px-3 py-2" aria-label="Playlist name" />
            <select value={channel} onChange={(event) => setChannel(event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Display channel">
              {CHANNELS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <button type="button" onClick={() => savePlaylist(detail?.status || "DRAFT")} className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Save draft</button>
            <button type="button" onClick={() => savePlaylist("PUBLISHED")} className="bg-plum px-3 py-2 text-xs uppercase tracking-[0.14em] text-paper">Publish</button>
          </div>
          <label className="mt-6 block text-xs uppercase tracking-[0.16em]">
            Upload image or video
            <input type="file" accept="image/png,image/jpeg,image/webp,video/mp4,video/webm" onChange={upload} className="mt-2 block w-full text-sm normal-case tracking-normal" />
          </label>
          {assets.length ? (
            <ul className="mt-4 flex flex-wrap gap-2 text-xs">
              {assets.map((asset) => <li key={asset.id} className="border border-charcoal/15 px-2 py-1">{asset.kind} · {Math.ceil(asset.byteSize / 1024)} KB</li>)}
            </ul>
          ) : null}
          <form onSubmit={saveSlide} className="mt-8 grid gap-3 border-t border-charcoal/15 pt-6">
            <div className="grid gap-3 md:grid-cols-3">
              <select name="kind" value={form.kind} onChange={setField} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Slide type">
                {KINDS.map((kind) => <option key={kind}>{kind}</option>)}
              </select>
              <select name="status" value={form.status} onChange={setField} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Slide status">
                <option value="PUBLISHED">Showing</option>
                <option value="DRAFT">Hidden</option>
              </select>
              <input name="durationMs" type="number" min="2000" max="120000" value={form.durationMs} onChange={setField} className="border border-charcoal/30 px-3 py-2" aria-label="Duration in milliseconds" />
            </div>
            <input name="headline" value={form.headline} onChange={setField} placeholder="Headline" className="border border-charcoal/30 px-3 py-2" />
            <textarea name="description" value={form.description} onChange={setField} placeholder="Description" className="border border-charcoal/30 px-3 py-2" />
            <input name="overlay" value={form.overlay} onChange={setField} placeholder="Text overlay" className="border border-charcoal/30 px-3 py-2" />
            <div className="grid gap-3 md:grid-cols-2">
              <input name="ctaLabel" value={form.ctaLabel} onChange={setField} placeholder="Button text, such as Vote" aria-label="Button text" className="border border-charcoal/30 px-3 py-2" />
              <input name="ctaHref" value={form.ctaHref} onChange={setField} placeholder="Button link, such as /vote or https://" aria-label="Button link" className="border border-charcoal/30 px-3 py-2" />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <input name="background" value={form.background} onChange={setField} aria-label="Background colour" className="border border-charcoal/30 px-3 py-2" />
              <select name="mediaPosition" value={form.mediaPosition} onChange={setField} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Media position">
                <option value="COVER">COVER</option>
                <option value="CONTAIN">CONTAIN</option>
                <option value="CENTER">CENTER</option>
              </select>
              <select name="transition" value={form.transition} onChange={setField} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Transition">
                <option value="FADE">FADE</option>
                <option value="CUT">CUT</option>
              </select>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <AssetSelect label="Desktop media" name="desktopAssetId" value={form.desktopAssetId} assets={assets} onChange={setField} />
              <AssetSelect label="Mobile media" name="mobileAssetId" value={form.mobileAssetId} assets={assets} onChange={setField} />
              <AssetSelect label="Reduced-motion still" name="stillAssetId" value={form.stillAssetId} assets={assets} onChange={setField} />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <input name="publishAt" type="datetime-local" value={form.publishAt} onChange={setField} aria-label="Publish at" className="border border-charcoal/30 px-3 py-2" />
              <input name="unpublishAt" type="datetime-local" value={form.unpublishAt} onChange={setField} aria-label="Unpublish at" className="border border-charcoal/30 px-3 py-2" />
              <input name="countdownAt" type="datetime-local" value={form.countdownAt} onChange={setField} aria-label="Countdown target" className="border border-charcoal/30 px-3 py-2" />
            </div>
            <label className="text-sm"><input name="showWordmark" type="checkbox" checked={form.showWordmark} onChange={setField} /> Wordmark</label>
            <label className="text-sm"><input name="showSymbol" type="checkbox" checked={form.showSymbol} onChange={setField} /> XR symbol</label>
            <button type="submit" className="justify-self-start bg-plum px-4 py-2 text-xs uppercase tracking-[0.14em] text-paper">{editing ? "Update slide" : "Add slide"}</button>
          </form>
          <ul className="mt-8 space-y-3">
            {(detail?.slides || []).map((slide, index) => (
              <li key={slide.id} className="flex flex-wrap items-center gap-3 border-t border-charcoal/15 pt-3">
                <span className="font-display text-2xl">{slide.headline || slide.kind}</span>
                <span className="text-xs uppercase tracking-[0.14em]">{slide.status === "PUBLISHED" ? "Showing" : "Hidden — not on the homepage"}</span>
                <button type="button" onClick={() => editSlide(slide)} className="text-xs uppercase tracking-[0.14em] underline">Edit</button>
                <button type="button" onClick={() => move(slide, -1)} disabled={index === 0} className="text-xs uppercase tracking-[0.14em]">Up</button>
                <button type="button" onClick={() => move(slide, 1)} disabled={index === detail.slides.length - 1} className="text-xs uppercase tracking-[0.14em]">Down</button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-2">
            <button type="button" onClick={() => showPreview().catch(fail)} className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Preview</button>
            <button type="button" onClick={() => setFrame("desktop")} className="border border-charcoal/20 px-3 py-2 text-xs uppercase tracking-[0.14em]">Desktop</button>
            <button type="button" onClick={() => setFrame("mobile")} className="border border-charcoal/20 px-3 py-2 text-xs uppercase tracking-[0.14em]">Mobile</button>
          </div>
          {preview ? (
            <div className={frame === "mobile" ? "mt-4 max-w-[390px]" : "mt-4"}>
              <LiveScreen initial={preview} channel={channel} preview framed={frame === "desktop"} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function channelLabel(id) {
  return CHANNELS.find((item) => item.id === id)?.label || id;
}

function kindOf(assets, id) {
  return assets.find((asset) => asset.id === id)?.kind || "IMAGE";
}

function AssetSelect({ label, name, value, assets, onChange }) {
  return (
    <label className="text-xs uppercase tracking-[0.14em]">
      {label}
      <select name={name} value={value} onChange={onChange} className="mt-1 w-full border border-charcoal/30 bg-paper px-3 py-2 text-sm normal-case tracking-normal">
        <option value="">None</option>
        {assets.map((asset, index) => <option key={asset.id} value={asset.id}>{asset.kind === "VIDEO" ? "Video" : "Image"} {index + 1} · {Math.ceil(asset.byteSize / 1024)} KB</option>)}
      </select>
    </label>
  );
}
