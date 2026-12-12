"use client";

import { useEffect, useState } from "react";
import { communities } from "@/lib/communities";
import { collections, fulfilmentMethods } from "@/lib/wristbands";

const sections = [
  ["campaigns", "Campaigns"],
  ["artists", "Artist Voting"],
  ["bots", "XR Social"],
  ["nominations", "Artist Nominations"],
  ["asks", "City asks"],
  ["leaderboard", "Leaderboards"],
  ["products", "Wristband Products"],
  ["inventory", "Inventory"],
  ["orders", "Orders"],
  ["refunds", "Payments & Refunds"],
  ["referrals", "Referral Analytics"],
  ["insights", "Audience Insights"],
];

async function adminFetch(path, token, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      Accept: options.body && !(options.body instanceof FormData) ? "application/json" : "application/json, text/csv",
      ...(options.body && typeof options.body === "string" ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (response.status === 401) {
    const error = new Error("Sign in again.");
    error.status = 401;
    throw error;
  }
  const type = response.headers.get("content-type") || "";
  if (type.includes("text/csv")) {
    return response.text();
  }
  const body = await response.json();
  if (!response.ok || body.success === false) {
    throw new Error(body.message || "The desk could not load.");
  }
  return body.data;
}

async function uploadPortrait(file, token) {
  const body = new FormData();
  body.append("file", file);
  const saved = await adminFetch("/api/v1/admin/road/media", token, { method: "POST", body });
  return saved.url;
}

export default function RoadDesk({ token, onUnauthorized }) {
  const [section, setSection] = useState("campaigns");
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");
  const [campaignId, setCampaignId] = useState("road-to-2027");

  async function readSection(nextSection, nextCampaign) {
    if (nextSection === "campaigns") {
      return adminFetch("/api/v1/admin/road/campaigns", token);
    }
    if (nextSection === "asks") {
      return adminFetch("/api/v1/admin/road/asks", token);
    }
    if (nextSection === "bots") {
      const [social, artistRows] = await Promise.all([
        adminFetch("/api/v1/admin/road/bots", token),
        adminFetch(`/api/v1/admin/road/artists?campaignId=${nextCampaign}`, token),
      ]);
      return { social, artists: artistRows };
    }
    if (nextSection === "artists" || nextSection === "nominations") {
      const path = nextSection === "nominations" ? "/api/v1/admin/road/nominations" : "/api/v1/admin/road/artists";
      return adminFetch(`${path}?campaignId=${nextCampaign}`, token);
    }
    if (nextSection === "leaderboard") {
      return adminFetch(`/api/v1/admin/road/leaderboard?campaignId=${nextCampaign}`, token);
    }
    if (nextSection === "products" || nextSection === "inventory") {
      return adminFetch("/api/v1/admin/road/inventory", token);
    }
    if (nextSection === "orders" || nextSection === "refunds") {
      return adminFetch("/api/v1/admin/road/orders", token);
    }
    if (nextSection === "referrals") {
      return adminFetch(`/api/v1/admin/road/referrals?campaignId=${nextCampaign}`, token);
    }
    return adminFetch(`/api/v1/admin/road/insights?campaignId=${nextCampaign}`, token);
  }

  useEffect(() => {
    let ignore = false;
    readSection(section, campaignId)
      .then((result) => {
        if (!ignore) {
          setData(result);
        }
      })
      .catch((error) => {
        if (ignore) {
          return;
        }
        if (error.status === 401) {
          onUnauthorized();
          return;
        }
        setMessage(error.message);
      });
    return () => {
      ignore = true;
    };
  }, [section, campaignId, token]);

  async function send(path, payload, success = "Saved.") {
    setMessage("");
    try {
      await adminFetch(path, token, { method: "POST", body: JSON.stringify(payload) });
      setData(await readSection(section, campaignId));
      setMessage(success);
    } catch (error) {
      if (error.status === 401) {
        onUnauthorized();
        return;
      }
      setMessage(error.message);
    }
  }

  async function downloadCsv() {
    const csv = await adminFetch(`/api/v1/admin/road/reports.csv?campaignId=${campaignId}`, token);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "road-to-2027.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <h1 className="font-display text-6xl leading-none text-plum">Road to XFRORAVE +</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {sections.map(([id, label]) => (
          <button key={id} type="button" onClick={() => { setMessage(""); setSection(id); }} className={`px-3 py-2 text-xs uppercase tracking-[0.14em] ${section === id ? "bg-plum text-paper" : "border border-charcoal/20"}`}>
            {label}
          </button>
        ))}
      </div>
      {message ? <p className="mt-4 text-sm text-plum">{message}</p> : null}
      {section === "campaigns" ? <Campaigns rows={data || []} onStatus={(id, status) => send(`/api/v1/admin/road/campaigns/${id}/status`, { status })} onSpend={(id, amountCents, note) => send(`/api/v1/admin/road/campaigns/${id}/spend`, { amountCents, note })} onCreate={(name) => send("/api/v1/admin/road/campaigns", { name })} /> : null}
      {section === "artists" ? <Artists rows={data || []} communities={communities} onUpload={(file) => uploadPortrait(file, token)} onCreate={(payload) => send("/api/v1/admin/road/artists", { ...payload, campaignId })} onPresent={(id, payload) => send(`/api/v1/admin/road/artists/${id}/presentation`, payload)} onDelete={(id) => send(`/api/v1/admin/road/artists/${id}/delete`, {}, "Removed.")} /> : null}
      {section === "bots" ? <Bots rows={data?.social || []} artists={(data?.artists || []).filter((row) => row.status !== "REJECTED")} onUpload={(file) => uploadPortrait(file, token)} onCreate={(payload) => send("/api/v1/admin/road/bots", payload, "Social proof added.")} onUpdate={(id, payload) => send(`/api/v1/admin/road/bots/${id}`, payload, "Social proof updated.")} onDelete={(id) => send(`/api/v1/admin/road/bots/${id}/delete`, {}, "Removed.")} /> : null}
      {section === "nominations" ? <Nominations rows={data || []} onStatus={(id, status) => send(`/api/v1/admin/road/artists/${id}/status`, { status })} /> : null}
      {section === "asks" ? <CityAsks rows={data || []} /> : null}
      {section === "leaderboard" ? <SimpleTable columns={["Rank", "Artist", "Community", "Votes"]} rows={(data || []).map((row) => [row.rank, row.name, row.communityId, row.votes])} /> : null}
      {section === "products" ? <Products rows={data || []} onCreate={(payload) => send("/api/v1/admin/road/products", payload)} onUpdate={(id, payload) => send(`/api/v1/admin/road/products/${id}`, payload)} /> : null}
      {section === "inventory" ? <Inventory rows={data || []} onStock={(id, stock) => send(`/api/v1/admin/road/products/${id}/stock`, { stock })} /> : null}
      {section === "orders" ? <SimpleTable columns={["When", "Email", "Status", "Total", "City"]} rows={(data || []).map((row) => [row.createdAt, row.email, row.status, row.totalCents, row.city])} /> : null}
      {section === "refunds" ? <Refunds rows={data || []} onRefund={(id, amountCents, reason) => send(`/api/v1/admin/road/orders/${id}/refund`, { amountCents, reason })} /> : null}
      {section === "referrals" ? <ReferralView data={data} /> : null}
      {section === "insights" ? <Insights data={data} onDownload={downloadCsv} /> : null}
    </div>
  );
}

function Campaigns({ rows, onStatus, onSpend, onCreate }) {
  const [name, setName] = useState("");
  const [spend, setSpend] = useState({ amount: "", note: "" });
  return (
    <div className="mt-8">
      <form className="flex flex-wrap gap-3" onSubmit={(event) => { event.preventDefault(); onCreate(name); }}>
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="New campaign" className="border border-charcoal/30 bg-paper px-3 py-2" />
        <button className="bg-plum px-4 py-2 text-xs uppercase tracking-[0.14em] text-paper" type="submit">Create draft</button>
      </form>
      <ul className="mt-6 space-y-4">
        {rows.map((row) => (
          <li key={row.id} className="border border-charcoal/15 p-4">
            <p className="font-display text-3xl">{row.name}</p>
            <p className="text-sm">{row.status} · {row.slug}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["PREVIEW", "PUBLISHED", "PAUSED", "CLOSED", "DRAFT"].map((status) => (
                <button key={status} type="button" onClick={() => onStatus(row.id, status)} className="border border-charcoal/30 px-3 py-2 text-xs uppercase tracking-[0.14em]">{status}</button>
              ))}
            </div>
            <form className="mt-3 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); onSpend(row.id, Number(spend.amount), spend.note); }}>
              <input value={spend.amount} onChange={(event) => setSpend({ ...spend, amount: event.target.value })} placeholder="Ad spend cents" className="border border-charcoal/30 px-3 py-2" />
              <input value={spend.note} onChange={(event) => setSpend({ ...spend, note: event.target.value })} placeholder="Note" className="border border-charcoal/30 px-3 py-2" />
              <button type="submit" className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Add spend</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Artists({ rows, communities, onCreate, onPresent, onUpload, onDelete }) {
  const [form, setForm] = useState({ name: "", communityId: communities[0]?.id || "", voteGoal: "", shownVotes: "", countryCode: "", city: "", imageUrl: "", featured: true, instagramUrl: "", spotifyUrl: "", youtubeUrl: "", tiktokUrl: "", xUrl: "" });
  const [note, setNote] = useState("");
  return (
    <div className="mt-8">
      <p className="max-w-2xl text-sm">Featured artists appear on the homepage. A published artist can be voted for while the count is still zero. Pause or close the campaign to stop voting. Homepage votes replaces the public count. Leave it empty to show confirmed votes only. Handles can be a name or a link. Spotify needs the artist link.</p>
      {note ? <p className="mt-3 text-sm text-plum">{note}</p> : null}
      <form className="mt-4 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); onCreate({ ...form, voteGoal: form.voteGoal ? Number(form.voteGoal) : null, shownVotes: form.shownVotes === "" ? null : Number(form.shownVotes), featured: form.featured }); }}>
        <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Artist" className="border border-charcoal/30 px-3 py-2" />
        <select value={form.communityId} onChange={(event) => setForm({ ...form, communityId: event.target.value })} className="border border-charcoal/30 bg-paper px-3 py-2">
          {communities.map((community) => <option key={community.id} value={community.id}>{community.screen || community.name}</option>)}
        </select>
        <input value={form.voteGoal} onChange={(event) => setForm({ ...form, voteGoal: event.target.value })} placeholder="Vote goal" className="w-28 border border-charcoal/30 px-3 py-2" />
        <input value={form.shownVotes} onChange={(event) => setForm({ ...form, shownVotes: event.target.value })} placeholder="Homepage votes" className="w-36 border border-charcoal/30 px-3 py-2" />
        <input value={form.countryCode} onChange={(event) => setForm({ ...form, countryCode: event.target.value })} placeholder="NG" maxLength={2} className="w-16 border border-charcoal/30 px-3 py-2" />
        <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="City" className="border border-charcoal/30 px-3 py-2" />
        <label className="text-xs uppercase tracking-[0.14em]">
          Picture
          <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block text-sm normal-case tracking-normal" onChange={(event) => pickPicture(event, onUpload, (url) => setForm((current) => ({ ...current, imageUrl: url })), setNote)} />
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} /> Feature on the homepage</label>
        <Handles values={form} onChange={(key, value) => setForm({ ...form, [key]: value })} />
        <button type="submit" className="bg-plum px-4 py-2 text-xs uppercase tracking-[0.14em] text-paper">Publish artist</button>
      </form>
      <ul className="mt-6 space-y-4">
        {rows.map((row) => (
          <ArtistGoal key={row.id} row={row} onPresent={onPresent} onUpload={onUpload} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
}

function ArtistGoal({ row, onPresent, onUpload, onDelete }) {
  const [goal, setGoal] = useState({
    voteGoal: row.voteGoal || "",
    shownVotes: row.shownVotes ?? "",
    countryCode: row.countryCode || "",
    city: row.city || "",
    imageUrl: row.imageUrl || "",
    featured: Boolean(row.featured),
    instagramUrl: row.instagramUrl || "",
    spotifyUrl: row.spotifyUrl || "",
    youtubeUrl: row.youtubeUrl || "",
    tiktokUrl: row.tiktokUrl || "",
    xUrl: row.xUrl || "",
  });
  const [note, setNote] = useState("");
  return (
    <li className="border-t border-charcoal/15 pt-4">
      <div className="flex items-center gap-4">
        {goal.imageUrl ? <img src={goal.imageUrl} alt="" className="h-16 w-16 object-cover" /> : null}
        <div>
          <p className="font-display text-3xl">{row.name}</p>
          <p className="text-sm">{row.communityId} · {row.status} · {row.featured ? "On the homepage" : "Hidden from the homepage"}</p>
        </div>
      </div>
      {note ? <p className="mt-2 text-sm text-plum">{note}</p> : null}
      <form className="mt-3 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); onPresent(row.id, { ...goal, voteGoal: goal.voteGoal ? Number(goal.voteGoal) : null, shownVotes: goal.shownVotes === "" ? null : Number(goal.shownVotes) }); }}>
        <input value={goal.voteGoal} onChange={(event) => setGoal({ ...goal, voteGoal: event.target.value })} placeholder="Vote goal" aria-label="Vote goal" className="w-28 border border-charcoal/30 px-3 py-2" />
        <input value={goal.shownVotes} onChange={(event) => setGoal({ ...goal, shownVotes: event.target.value })} placeholder="Homepage votes" aria-label="Homepage votes" className="w-36 border border-charcoal/30 px-3 py-2" />
        <input value={goal.countryCode} onChange={(event) => setGoal({ ...goal, countryCode: event.target.value })} placeholder="Country" maxLength={2} className="w-20 border border-charcoal/30 px-3 py-2" />
        <input value={goal.city} onChange={(event) => setGoal({ ...goal, city: event.target.value })} placeholder="City" className="border border-charcoal/30 px-3 py-2" />
        <label className="text-xs uppercase tracking-[0.14em]">
          Picture
          <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block text-sm normal-case tracking-normal" onChange={(event) => pickPicture(event, onUpload, (url) => setGoal((current) => ({ ...current, imageUrl: url })), setNote)} />
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={goal.featured} onChange={(event) => setGoal({ ...goal, featured: event.target.checked })} /> Feature on the homepage</label>
        <Handles values={goal} onChange={(key, value) => setGoal({ ...goal, [key]: value })} />
        <button type="submit" className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Save</button>
        <button type="button" onClick={() => { if (window.confirm(`Remove ${row.name} from voting?`)) onDelete(row.id); }} className="border border-plum px-3 py-2 text-xs uppercase tracking-[0.14em] text-plum">Delete</button>
      </form>
    </li>
  );
}

function Handles({ values, onChange }) {
  const fields = [
    ["instagramUrl", "Instagram"],
    ["spotifyUrl", "Spotify"],
    ["youtubeUrl", "YouTube"],
    ["tiktokUrl", "TikTok"],
    ["xUrl", "X"],
  ];
  return (
    <div className="flex w-full flex-wrap gap-2">
      {fields.map(([key, label]) => (
        <input
          key={key}
          value={values[key] || ""}
          onChange={(event) => onChange(key, event.target.value)}
          placeholder={label}
          aria-label={label}
          className="border border-charcoal/30 px-3 py-2"
        />
      ))}
    </div>
  );
}

function Bots({ rows, artists, onCreate, onUpdate, onUpload, onDelete }) {
  const [form, setForm] = useState({ name: "", imageUrl: "", active: true, sortOrder: "0", artistIds: [] });
  const [note, setNote] = useState("");
  return (
    <div className="mt-8">
      <p className="max-w-2xl text-sm">XR Social is dummy social proof. Add a name and a picture, then choose the artists that face appears on. Leave every artist unchecked and it stays hidden. Leave the picture empty to show the XR logo. These people have no account and no profile page.</p>
      {note ? <p className="mt-3 text-sm text-plum">{note}</p> : null}
      <form className="mt-4 flex flex-wrap items-end gap-2" onSubmit={(event) => { event.preventDefault(); onCreate({ name: form.name, imageUrl: form.imageUrl, active: form.active, sortOrder: Number(form.sortOrder) || 0, artistIds: form.artistIds }); }}>
        <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" aria-label="Bot name" className="border border-charcoal/30 px-3 py-2" />
        <input value={form.sortOrder} onChange={(event) => setForm({ ...form, sortOrder: event.target.value })} aria-label="Display order" className="w-20 border border-charcoal/30 px-3 py-2" />
        <label className="text-xs uppercase tracking-[0.14em]">
          Picture
          <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block text-sm normal-case tracking-normal" onChange={(event) => pickPicture(event, onUpload, (url) => setForm((current) => ({ ...current, imageUrl: url })), setNote)} />
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} /> Showing</label>
        <Placement artists={artists} selected={form.artistIds} onChange={(artistIds) => setForm({ ...form, artistIds })} />
        <button type="submit" className="bg-plum px-4 py-2 text-xs uppercase tracking-[0.14em] text-paper">Add</button>
      </form>
      <ul className="mt-6 space-y-4">
        {rows.map((row) => (
          <BotRow key={row.id} row={row} artists={artists} onUpdate={onUpdate} onUpload={onUpload} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
}

function BotRow({ row, artists, onUpdate, onUpload, onDelete }) {
  const [form, setForm] = useState({
    name: row.name || "",
    imageUrl: row.imageUrl || "",
    active: Boolean(row.active),
    sortOrder: String(row.sortOrder ?? 0),
    artistIds: (row.artistIds || "").split(",").map((id) => id.trim()).filter(Boolean),
  });
  const [note, setNote] = useState("");
  return (
    <li className="flex flex-wrap items-end gap-2 border-t border-charcoal/15 pt-4">
      {form.imageUrl ? <img src={form.imageUrl} alt="" className="h-14 w-14 rounded-full object-cover" /> : null}
      <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} aria-label="Bot name" className="border border-charcoal/30 px-3 py-2" />
      <input value={form.sortOrder} onChange={(event) => setForm({ ...form, sortOrder: event.target.value })} aria-label="Display order" className="w-20 border border-charcoal/30 px-3 py-2" />
      <label className="text-xs uppercase tracking-[0.14em]">
        Picture
        <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block text-sm normal-case tracking-normal" onChange={(event) => pickPicture(event, onUpload, (url) => setForm((current) => ({ ...current, imageUrl: url })), setNote)} />
      </label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} /> Showing</label>
      <Placement artists={artists} selected={form.artistIds} onChange={(artistIds) => setForm({ ...form, artistIds })} />
      <button type="button" onClick={() => onUpdate(row.id, { name: form.name, imageUrl: form.imageUrl, active: form.active, sortOrder: Number(form.sortOrder) || 0, artistIds: form.artistIds })} className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Save</button>
      <button type="button" onClick={() => { if (window.confirm(`Remove ${row.name} from XR Social?`)) onDelete(row.id); }} className="border border-plum px-3 py-2 text-xs uppercase tracking-[0.14em] text-plum">Delete</button>
      {note ? <p className="w-full text-sm text-plum">{note}</p> : null}
    </li>
  );
}

function Placement({ artists, selected, onChange }) {
  return (
    <fieldset className="w-full">
      <legend className="text-xs uppercase tracking-[0.14em]">Show on</legend>
      {artists.length === 0 ? <p className="mt-2 text-sm">Add an artist first.</p> : (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {artists.map((artist) => (
            <label key={artist.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(artist.id)}
                onChange={() => onChange(selected.includes(artist.id) ? selected.filter((id) => id !== artist.id) : [...selected, artist.id])}
              />
              {artist.name}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}

function pickPicture(event, onUpload, apply, setNote) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) {
    return;
  }
  setNote("");
  onUpload(file).then(apply).catch((error) => setNote(error.message));
}

function CityAsks({ rows }) {
  return (
    <div className="mt-8">
      <p className="max-w-2xl text-sm">These asks are in review. An artist appears on the lineup only after you add them.</p>
      <ul className="mt-6 space-y-3">
        {rows.length === 0 ? <li>No city asks yet.</li> : null}
        {rows.map((row) => (
          <li key={row.id} className="border-t border-charcoal/15 pt-3">
            <p className="font-display text-3xl">{row.artistName}</p>
            <p className="text-sm">{[row.location || row.city, row.country].filter(Boolean).join(", ")} · {(row.names || []).length} {(row.names || []).length === 1 ? "name" : "names"}</p>
            {row.reason ? <p className="mt-2 max-w-2xl text-sm">{row.reason}</p> : null}
            <a href={`/want/${row.id}`} className="text-xs uppercase tracking-[0.14em] underline">Open the share page</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Nominations({ rows, onStatus }) {
  return (
    <ul className="mt-8 space-y-3">
      {rows.length === 0 ? <li>No nominations waiting.</li> : null}
      {rows.map((row) => (
        <li key={row.id} className="border border-charcoal/15 p-4">
          <p className="font-display text-3xl">{row.name}</p>
          <p className="text-sm">{row.communityId} · {row.nomineeEmail}</p>
          <p className="mt-2 text-sm">{row.note}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => onStatus(row.id, "PUBLISHED")} className="bg-plum px-3 py-2 text-xs uppercase tracking-[0.14em] text-paper">Publish</button>
            <button type="button" onClick={() => onStatus(row.id, "REJECTED")} className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Reject</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

const emptyProduct = {
  name: "",
  communityId: "",
  description: "",
  photoUrl: "",
  frontImageUrl: "",
  backImageUrl: "",
  collection: "XR_ORIGINALS",
  countryCode: "",
  colours: "",
  sizes: "",
  priceCents: "",
  compareAtCents: "",
  manufacturingCostCents: "",
  landedCostCents: "",
  currency: "EUR",
  stock: 0,
  sku: "",
  reservedQuantity: 0,
  supplier: "",
  supplierSku: "",
  nfcChipType: "",
  featured: false,
  limitedEdition: false,
  publication: "DRAFT",
  displayOrder: 0,
  availability: "COMING_SOON",
  fulfilmentMethod: "INTERNAL_FULFILMENT",
  identifierRequired: true,
};

function productPayload(form, includeStock) {
  const cents = (value) => (value === "" || value === null || value === undefined ? null : Number(value));
  return {
    ...form,
    priceCents: Number(form.priceCents) || 0,
    compareAtCents: cents(form.compareAtCents),
    manufacturingCostCents: cents(form.manufacturingCostCents),
    landedCostCents: cents(form.landedCostCents),
    stock: includeStock ? Number(form.stock) || 0 : undefined,
    reservedQuantity: Number(form.reservedQuantity) || 0,
    displayOrder: Number(form.displayOrder) || 0,
    active: form.publication === "PUBLISHED",
    preorderEnabled: form.availability === "PREORDER",
  };
}

function Products({ rows, onCreate, onUpdate }) {
  const [form, setForm] = useState(emptyProduct);
  const [editing, setEditing] = useState("");
  function set(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }
  function edit(row) {
    setEditing(row.id);
    setForm({
      ...emptyProduct,
      ...row,
      colours: row.colours || "",
      sizes: row.sizes || "",
      priceCents: row.priceCents ?? "",
      compareAtCents: row.compareAtCents ?? "",
      manufacturingCostCents: row.manufacturingCostCents ?? "",
      landedCostCents: row.landedCostCents ?? "",
      stock: row.stock ?? 0,
      reservedQuantity: row.reservedQuantity ?? 0,
      displayOrder: row.displayOrder ?? 0,
      publication: row.publication || (row.active ? "PUBLISHED" : "DRAFT"),
      availability: row.availability || (row.preorderEnabled ? "PREORDER" : "IN_STOCK"),
      fulfilmentMethod: row.fulfilmentMethod || "INTERNAL_FULFILMENT",
      featured: Boolean(row.featured),
      limitedEdition: Boolean(row.limitedEdition),
    });
  }
  return (
    <div className="mt-8">
      <form className="grid max-w-3xl gap-3" onSubmit={(event) => { event.preventDefault(); const payload = productPayload(form, !editing); if (editing) { onUpdate(editing, payload); } else { onCreate(payload); } setForm(emptyProduct); setEditing(""); }}>
        <p className="text-xs uppercase tracking-[0.16em]">{editing ? "Edit design" : "New design"}</p>
        <input value={form.name} onChange={(event) => set("name", event.target.value)} placeholder="Product name" className="border border-charcoal/30 px-3 py-2" required />
        <textarea value={form.description} onChange={(event) => set("description", event.target.value)} placeholder="Description" className="border border-charcoal/30 px-3 py-2" />
        <div className="grid gap-3 md:grid-cols-3">
          <input value={form.photoUrl} onChange={(event) => set("photoUrl", event.target.value)} placeholder="https:// product image" className="border border-charcoal/30 px-3 py-2" />
          <input value={form.frontImageUrl} onChange={(event) => set("frontImageUrl", event.target.value)} placeholder="https:// front design" className="border border-charcoal/30 px-3 py-2" />
          <input value={form.backImageUrl} onChange={(event) => set("backImageUrl", event.target.value)} placeholder="https:// back design" className="border border-charcoal/30 px-3 py-2" />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <select value={form.collection} onChange={(event) => set("collection", event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Collection">
            {collections.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <select value={form.communityId} onChange={(event) => set("communityId", event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Sound">
            <option value="">No sound</option>
            {communities.map((community) => <option key={community.id} value={community.id}>{community.screen || community.name}</option>)}
          </select>
          <input value={form.countryCode} onChange={(event) => set("countryCode", event.target.value)} placeholder="Country code" maxLength={2} className="border border-charcoal/30 px-3 py-2" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <input value={form.colours} onChange={(event) => set("colours", event.target.value)} placeholder="Colours, separated by commas" className="border border-charcoal/30 px-3 py-2" />
          <input value={form.sizes} onChange={(event) => set("sizes", event.target.value)} placeholder="Sizes, separated by commas" className="border border-charcoal/30 px-3 py-2" />
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <input type="number" value={form.priceCents} onChange={(event) => set("priceCents", event.target.value)} placeholder="Retail cents" className="border border-charcoal/30 px-3 py-2" aria-label="Retail price in cents" />
          <input type="number" value={form.compareAtCents} onChange={(event) => set("compareAtCents", event.target.value)} placeholder="Original cents" className="border border-charcoal/30 px-3 py-2" aria-label="Original price in cents" />
          <input type="number" value={form.manufacturingCostCents} onChange={(event) => set("manufacturingCostCents", event.target.value)} placeholder="Make cents" className="border border-charcoal/30 px-3 py-2" aria-label="Manufacturing cost in cents" />
          <input type="number" value={form.landedCostCents} onChange={(event) => set("landedCostCents", event.target.value)} placeholder="Landed cents" className="border border-charcoal/30 px-3 py-2" aria-label="Landed cost in cents" />
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <input value={form.sku} onChange={(event) => set("sku", event.target.value)} placeholder="SKU" className="border border-charcoal/30 px-3 py-2" />
          <input type="number" value={form.stock} onChange={(event) => set("stock", event.target.value)} placeholder="Stock" className="border border-charcoal/30 px-3 py-2" aria-label="Stock quantity" disabled={Boolean(editing)} />
          <input type="number" value={form.reservedQuantity} onChange={(event) => set("reservedQuantity", event.target.value)} placeholder="Reserved" className="border border-charcoal/30 px-3 py-2" aria-label="Reserved quantity" />
          <input type="number" value={form.displayOrder} onChange={(event) => set("displayOrder", event.target.value)} placeholder="Order" className="border border-charcoal/30 px-3 py-2" aria-label="Display order" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <input value={form.supplier} onChange={(event) => set("supplier", event.target.value)} placeholder="Supplier" className="border border-charcoal/30 px-3 py-2" />
          <input value={form.supplierSku} onChange={(event) => set("supplierSku", event.target.value)} placeholder="Supplier product id" className="border border-charcoal/30 px-3 py-2" />
        </div>
        <input value={form.nfcChipType} onChange={(event) => set("nfcChipType", event.target.value)} placeholder="NFC chip type" className="border border-charcoal/30 px-3 py-2" />
        <div className="grid gap-3 md:grid-cols-3">
          <select value={form.availability} onChange={(event) => set("availability", event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Availability">
            {["COMING_SOON", "PREORDER", "IN_STOCK", "LOW_STOCK", "SOLD_OUT", "DISCONTINUED"].map((status) => <option key={status}>{status}</option>)}
          </select>
          <select value={form.publication} onChange={(event) => set("publication", event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Publication">
            <option value="DRAFT">DRAFT</option>
            <option value="PUBLISHED">PUBLISHED</option>
          </select>
          <select value={form.fulfilmentMethod} onChange={(event) => set("fulfilmentMethod", event.target.value)} className="border border-charcoal/30 bg-paper px-3 py-2" aria-label="Fulfilment">
            {fulfilmentMethods.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
        <label className="text-sm"><input type="checkbox" checked={form.featured} onChange={(event) => set("featured", event.target.checked)} /> Feature on the homepage</label>
        <label className="text-sm"><input type="checkbox" checked={form.limitedEdition} onChange={(event) => set("limitedEdition", event.target.checked)} /> Limited edition</label>
        <label className="text-sm"><input type="checkbox" checked={form.identifierRequired} onChange={(event) => set("identifierRequired", event.target.checked)} /> Unique wristband number after payment</label>
        <button type="submit" className="justify-self-start bg-plum px-4 py-2 text-xs uppercase tracking-[0.14em] text-paper">{editing ? "Update product" : "Save product"}</button>
      </form>
      <ul className="mt-8 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center gap-3 border-t border-charcoal/15 pt-3">
            <span className="font-display text-2xl">{row.name}</span>
            <span className="text-sm">{row.availability || "—"} · {row.publication || (row.active ? "PUBLISHED" : "DRAFT")} · {row.soldQuantity || 0} sold</span>
            <button type="button" onClick={() => edit(row)} className="text-xs uppercase tracking-[0.14em] underline">Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Inventory({ rows, onStock }) {
  const [stock, setStock] = useState({});
  return (
    <ul className="mt-8 space-y-3">
      {rows.map((row) => (
        <li key={row.id} className="flex flex-wrap items-center gap-3 border-t border-charcoal/15 pt-3">
          <span className="font-display text-2xl">{row.name}</span>
          <span className="text-sm">{row.stock} in stock · {row.active ? "On sale" : "Hidden"}</span>
          <input type="number" value={stock[row.id] ?? row.stock} onChange={(event) => setStock({ ...stock, [row.id]: event.target.value })} className="w-24 border border-charcoal/30 px-2 py-1" />
          <button type="button" onClick={() => onStock(row.id, Number(stock[row.id] ?? row.stock))} className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.14em]">Update</button>
        </li>
      ))}
    </ul>
  );
}

function Refunds({ rows, onRefund }) {
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const paid = rows.filter((row) => row.status === "PAID");
  return (
    <ul className="mt-8 space-y-4">
      {paid.length === 0 ? <li>No paid orders.</li> : null}
      {paid.map((row) => (
        <li key={row.id} className="border border-charcoal/15 p-4">
          <p>{row.email} · {row.totalCents - row.refundedCents} cents remaining</p>
          <form className="mt-3 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); onRefund(row.id, Number(amount), reason); }}>
            <input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Cents" className="border border-charcoal/30 px-3 py-2" />
            <input value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Reason" className="border border-charcoal/30 px-3 py-2" />
            <button type="submit" className="bg-plum px-3 py-2 text-xs uppercase tracking-[0.14em] text-paper">Refund</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

function ReferralView({ data }) {
  if (!data) {
    return null;
  }
  return (
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <SimpleTable columns={["Artist link", "Clicks"]} rows={Object.entries(data.shareClicks || {}).map(([key, value]) => [key, value])} />
      <SimpleTable columns={["Referral code", "Signups"]} rows={Object.entries(data.referralSignups || {}).map(([key, value]) => [key, value])} />
    </div>
  );
}

function Insights({ data, onDownload }) {
  if (!data) {
    return null;
  }
  const fields = [
    ["Verified registrations", data.verifiedRegistrations],
    ["Unique voters", data.uniqueVoters],
    ["Total votes", data.totalVotes],
    ["Paying customers", data.payingCustomers],
    ["Gross cents", data.grossCents],
    ["Refund cents", data.refundCents],
    ["Net cents", data.netCents],
    ["Ad spend cents", data.adSpendCents],
    ["Cost per verified registration", data.costPerVerifiedRegistrationCents],
    ["Cost per paying customer", data.costPerPayingCustomerCents],
    ["Waitlist purchases", data.waitlistPurchases],
    ["Waitlist conversion", data.waitlistConversion],
  ];
  return (
    <div className="mt-8">
      <button type="button" onClick={onDownload} className="border border-charcoal px-4 py-2 text-xs uppercase tracking-[0.14em]">Download CSV</button>
      <p className="mt-3 max-w-xl text-sm">The export is aggregate only. It does not include customer email addresses.</p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label} className="border border-charcoal/15 px-3 py-3">
            <dt className="text-xs uppercase tracking-[0.14em]">{label}</dt>
            <dd className="mt-1 font-display text-3xl">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
      {(data.rankings || []).length ? <SimpleTable columns={["Artist", "Community", "Votes"]} rows={data.rankings.map((row) => [row.name, row.communityId, row.votes])} /> : null}
      {Object.keys(data.communities || {}).length ? <SimpleTable columns={["Community", "Votes"]} rows={Object.entries(data.communities).map(([key, value]) => [key, value])} /> : null}
      {Object.keys(data.countries || {}).length ? <SimpleTable columns={["Country", "Voters"]} rows={Object.entries(data.countries).map(([key, value]) => [key, value])} /> : null}
    </div>
  );
}

function SimpleTable({ columns, rows }) {
  if (!rows || rows.length === 0) {
    return <p className="mt-6">Nothing here yet.</p>;
  }
  return (
    <div className="mt-6 overflow-x-auto border border-charcoal/20">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-cream">
          <tr>{columns.map((column) => <th key={column} className="px-3 py-3 text-xs uppercase tracking-[0.14em]">{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-charcoal/15">
              {row.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-3">{String(cell ?? "—")}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
