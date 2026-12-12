"use client";

import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";
import { adminRequest } from "@/lib/admin";
import {
  attendanceOptions,
  brandCategories,
  brandStatuses,
  labelFor,
  participationTypes,
  publishableStatuses,
} from "@/lib/brands";
import { events } from "@/lib/events";

const emptyDraft = {
  brandName: "",
  founderName: "",
  email: "",
  city: "",
  country: "",
  category: "FASHION",
  websiteUrl: "",
  instagramUrl: "",
  tiktokUrl: "",
  description: "",
  participationType: "PHYSICAL_SHOWCASE",
  attendance: "UNSURE",
  blackOwnedDeclared: true,
  displayPermission: true,
  privacyAccepted: true,
  status: "PENDING_REVIEW",
  published: false,
  exhibitionSpot: "",
  eventIds: [],
};

export default function BrandsDesk({ token, onUnauthorized }) {
  const [filters, setFilters] = useState({ category: "", city: "", country: "", status: "", eventId: "" });
  const [brands, setBrands] = useState([]);
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(null);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [previews, setPreviews] = useState({});
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) {
            params.set(key, value);
          }
        });
        const body = await adminRequest(`/api/v1/admin/brands?${params}`, token);
        if (!cancelled) {
          setBrands(body.data || []);
          setError("");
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
  }, [token, filters, refresh, onUnauthorized]);

  useEffect(() => {
    if (!selected) {
      return undefined;
    }
    let cancelled = false;
    const created = [];
    async function loadImages() {
      const next = {};
      for (const asset of selected.assets || []) {
        try {
          const response = await adminRequest(asset.path, token);
          const url = URL.createObjectURL(await response.blob());
          created.push(url);
          next[asset.id] = url;
        } catch {
          next[asset.id] = "";
        }
      }
      if (!cancelled) {
        setPreviews(next);
      }
    }
    loadImages();
    return () => {
      cancelled = true;
      created.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selected, token]);

  function choose(brand) {
    setAdding(false);
    setSelected(brand);
    setDraft(toDraft(brand));
    setMessage("");
    setError("");
  }

  async function save(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    const canPublish = publishableStatuses.includes(draft.status) && draft.blackOwnedDeclared && draft.displayPermission;
    const payload = { ...draft, published: canPublish ? draft.published : false, privacyAccepted: draft.privacyAccepted };
    try {
      const body = await adminRequest(`/api/v1/admin/brands/${selected.id}`, token, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setSelected(body.data);
      setDraft(toDraft(body.data));
      setMessage(body.message);
      setRefresh((value) => value + 1);
    } catch (saveError) {
      if (saveError.status === 401) {
        onUnauthorized();
        return;
      }
      setError(saveError.message);
    }
  }

  async function uploadMaterials(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("logo")?.size && !data.getAll("products").some((file) => file.size)) {
      setError("Choose a logo or product photographs.");
      return;
    }
    setError("");
    try {
      const body = await adminRequest(`/api/v1/admin/brands/${selected.id}/assets`, token, { method: "POST", body: data });
      setSelected(body.data);
      setMessage(body.message);
      event.currentTarget.reset();
      setRefresh((value) => value + 1);
    } catch (uploadError) {
      if (uploadError.status === 401) {
        onUnauthorized();
        return;
      }
      setError(uploadError.message);
    }
  }

  async function removeAsset(assetId) {
    setError("");
    try {
      const body = await adminRequest(`/api/v1/admin/brands/${selected.id}/assets/${assetId}`, token, { method: "DELETE" });
      setSelected(body.data);
      setMessage(body.message);
      setRefresh((value) => value + 1);
    } catch (removeError) {
      if (removeError.status === 401) {
        onUnauthorized();
        return;
      }
      setError(removeError.message);
    }
  }

  async function downloadExport() {
    setError("");
    const query = filters.eventId ? `?eventId=${encodeURIComponent(filters.eventId)}` : "";
    try {
      const response = await adminRequest(`/api/v1/admin/brands/export${query}`, token);
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "xfrorave-brand-screens.zip";
      link.click();
      URL.revokeObjectURL(url);
    } catch (exportError) {
      if (exportError.status === 401) {
        onUnauthorized();
        return;
      }
      setError(exportError.message);
    }
  }

  const logoPreview = selected?.assets?.find((asset) => asset.kind === "LOGO");

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-5xl leading-none text-plum">Brands & Businesses</h2>
          <p className="mt-3 max-w-xl text-sm">
            Review Black Business Therapy applications. Approving a brand does not classify it as a paid sponsor.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setAdding((open) => !open)} className="border border-charcoal px-4 py-2 text-xs uppercase tracking-[0.16em]">
            Add a brand
          </button>
          <button type="button" onClick={downloadExport} className="bg-plum px-4 py-2 text-xs uppercase tracking-[0.16em] text-paper">
            Export screen assets
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-5">
        <FilterSelect label="Category" value={filters.category} onChange={(category) => setFilters({ ...filters, category })} options={brandCategories} />
        <FilterText label="City" value={filters.city} onChange={(city) => setFilters({ ...filters, city })} />
        <FilterText label="Country" value={filters.country} onChange={(country) => setFilters({ ...filters, country })} />
        <FilterSelect label="Status" value={filters.status} onChange={(status) => setFilters({ ...filters, status })} options={brandStatuses} />
        <FilterSelect
          label="Edition"
          value={filters.eventId}
          onChange={(eventId) => setFilters({ ...filters, eventId })}
          options={events.map((event) => ({ value: event.id, label: event.name }))}
        />
      </div>
      <button type="button" onClick={() => setFilters({ ...filters, city: "Berlin" })} className="mt-3 text-xs uppercase tracking-[0.16em] underline underline-offset-4">
        Prioritise Berlin
      </button>

      {adding ? (
        <ManualBrandForm
          token={token}
          onUnauthorized={onUnauthorized}
          onCreated={(brand) => {
            setAdding(false);
            setSelected(brand);
            setDraft(toDraft(brand));
            setMessage("Brand added.");
            setRefresh((value) => value + 1);
          }}
        />
      ) : null}

      {error ? <p className="mt-4 text-sm text-plum">{error}</p> : null}
      {message ? <p className="mt-4 text-sm">{message}</p> : null}

      {brands.length === 0 ? (
        <p className="mt-8">No brands match these filters.</p>
      ) : (
        <div className="mt-6 overflow-x-auto border border-charcoal/20">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-cream">
              <tr>
                {["Brand", "City", "Country", "Category", "Status", "Published"].map((column) => (
                  <th key={column} className="px-3 py-3 text-xs uppercase tracking-[0.14em]">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id} className={`border-t border-charcoal/15 ${selected?.id === brand.id ? "bg-cream/70" : ""}`}>
                  <td className="px-3 py-3">
                    <button type="button" onClick={() => choose(brand)} className="text-left underline underline-offset-4">
                      {brand.brandName}
                    </button>
                  </td>
                  <td className="px-3 py-3">{brand.city}</td>
                  <td className="px-3 py-3">{brand.country}</td>
                  <td className="px-3 py-3">{labelFor(brandCategories, brand.category)}</td>
                  <td className="px-3 py-3">{labelFor(brandStatuses, brand.status)}</td>
                  <td className="px-3 py-3">{brand.published ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {draft && selected ? (
        <div className="mt-10 grid gap-8 border-t border-charcoal/20 pt-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={save} className="grid gap-4">
            <h3 className="font-display text-4xl text-plum">{selected.brandName}</h3>
            <p className="text-sm">Source: {selected.source === "MANUAL" ? "Added in the desk" : "Application"}. Business email: {selected.email}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Brand name" value={draft.brandName} onChange={(brandName) => setDraft({ ...draft, brandName })} />
              <Field label="Founder name" value={draft.founderName} onChange={(founderName) => setDraft({ ...draft, founderName })} />
              <Field label="Business email" value={draft.email} onChange={(email) => setDraft({ ...draft, email })} />
              <Field label="City" value={draft.city} onChange={(city) => setDraft({ ...draft, city })} />
              <Field label="Country" value={draft.country} onChange={(country) => setDraft({ ...draft, country })} />
              <DraftSelect label="Category" value={draft.category} options={brandCategories} onChange={(category) => setDraft({ ...draft, category })} />
              <DraftSelect label="Participation" value={draft.participationType} options={participationTypes} onChange={(participationType) => setDraft({ ...draft, participationType })} />
              <DraftSelect label="Can attend" value={draft.attendance} options={attendanceOptions} onChange={(attendance) => setDraft({ ...draft, attendance })} />
            </div>
            <Field label="Website" value={draft.websiteUrl} onChange={(websiteUrl) => setDraft({ ...draft, websiteUrl })} />
            <Field label="Instagram" value={draft.instagramUrl} onChange={(instagramUrl) => setDraft({ ...draft, instagramUrl })} />
            <Field label="TikTok" value={draft.tiktokUrl} onChange={(tiktokUrl) => setDraft({ ...draft, tiktokUrl })} />
            <label className="block text-xs uppercase tracking-[0.18em]">
              Description
              <textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows={5} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
            </label>
            <DraftSelect
              label="Status"
              value={draft.status}
              options={brandStatuses}
              onChange={(status) => setDraft({ ...draft, status, published: publishableStatuses.includes(status) ? draft.published : false })}
            />
            <p className="text-sm">A selected business stays off the paid sponsor list. Sponsorship is a separate agreement.</p>
            <Field label="Physical exhibition spot" value={draft.exhibitionSpot} onChange={(exhibitionSpot) => setDraft({ ...draft, exhibitionSpot })} />
            <fieldset>
              <legend className="text-xs uppercase tracking-[0.18em]">Festival editions</legend>
              <div className="mt-3 grid gap-2">
                {events.map((event) => (
                  <label key={event.id} className="flex items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={draft.eventIds.includes(event.id)}
                      onChange={() => setDraft({ ...draft, eventIds: toggleId(draft.eventIds, event.id) })}
                    />
                    {event.name} — {event.city}
                  </label>
                ))}
                {draft.eventIds.filter((id) => !events.some((event) => event.id === id)).map((id) => (
                  <label key={id} className="flex items-center gap-3 text-sm">
                    <input type="checkbox" checked onChange={() => setDraft({ ...draft, eventIds: toggleId(draft.eventIds, id) })} />
                    {id}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1" checked={draft.blackOwnedDeclared} onChange={(event) => setDraft({ ...draft, blackOwnedDeclared: event.target.checked })} />
              Black-owned business self-declaration
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1" checked={draft.displayPermission} onChange={(event) => setDraft({ ...draft, displayPermission: event.target.checked })} />
              Permission to display submitted materials
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={Boolean(draft.published) && publishableStatuses.includes(draft.status)}
                disabled={!publishableStatuses.includes(draft.status) || !draft.blackOwnedDeclared || !draft.displayPermission}
                onChange={(event) => setDraft({ ...draft, published: event.target.checked })}
              />
              Publish on the public website
            </label>
            <button type="submit" className="justify-self-start bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
              Save brand
            </button>
          </form>
          <div>
            <BrandMark brand={{ ...selected, ...draft }} logoUrl={logoPreview ? previews[logoPreview.id] : ""} />
            <p className="mt-3 text-xs uppercase tracking-[0.16em]">Screen preview. Not a sponsorship lockup.</p>
            <ul className="mt-6 grid gap-3">
              {(selected.assets || []).map((asset) => (
                <li key={asset.id} className="flex items-center justify-between gap-3 border border-charcoal/20 px-3 py-2 text-sm">
                  <span>{asset.kind === "LOGO" ? "Logo" : "Photograph"} — {asset.originalFilename}</span>
                  <button type="button" onClick={() => removeAsset(asset.id)} className="text-xs uppercase tracking-[0.14em] text-plum">
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={uploadMaterials} className="mt-4 grid gap-3">
              <label className="text-xs uppercase tracking-[0.18em]">
                Replace logo
                <input name="logo" type="file" accept="image/png,image/jpeg,image/webp" className="mt-2 block w-full text-sm normal-case tracking-normal" />
              </label>
              <label className="text-xs uppercase tracking-[0.18em]">
                Add product photographs
                <input name="products" type="file" accept="image/png,image/jpeg,image/webp" multiple className="mt-2 block w-full text-sm normal-case tracking-normal" />
              </label>
              <button type="submit" className="justify-self-start border border-charcoal px-4 py-2 text-xs uppercase tracking-[0.16em]">
                Save materials
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ManualBrandForm({ token, onUnauthorized, onCreated }) {
  const [draft, setDraft] = useState(emptyDraft);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    data.set("brand", new Blob([JSON.stringify({ ...draft, privacyAccepted: draft.privacyAccepted })], { type: "application/json" }));
    try {
      const body = await adminRequest("/api/v1/admin/brands", token, { method: "POST", body: data });
      onCreated(body.data);
    } catch (createError) {
      if (createError.status === 401) {
        onUnauthorized();
        return;
      }
      setError(createError.message);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-4 border border-charcoal/20 bg-cream p-4">
      <h3 className="font-display text-3xl text-plum">Add a brand</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Brand name" value={draft.brandName} onChange={(brandName) => setDraft({ ...draft, brandName })} />
        <Field label="Founder name" value={draft.founderName} onChange={(founderName) => setDraft({ ...draft, founderName })} />
        <Field label="Business email" value={draft.email} onChange={(email) => setDraft({ ...draft, email })} />
        <Field label="City" value={draft.city} onChange={(city) => setDraft({ ...draft, city })} />
        <Field label="Country" value={draft.country} onChange={(country) => setDraft({ ...draft, country })} />
        <DraftSelect label="Category" value={draft.category} options={brandCategories} onChange={(category) => setDraft({ ...draft, category })} />
      </div>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Description
        <textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows={4} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="text-xs uppercase tracking-[0.18em]">
        Logo
        <input name="logo" type="file" accept="image/png,image/jpeg,image/webp" className="mt-2 block w-full text-sm normal-case tracking-normal" />
      </label>
      <label className="text-xs uppercase tracking-[0.18em]">
        Product photographs
        <input name="products" type="file" accept="image/png,image/jpeg,image/webp" multiple className="mt-2 block w-full text-sm normal-case tracking-normal" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1" checked={draft.blackOwnedDeclared} onChange={(event) => setDraft({ ...draft, blackOwnedDeclared: event.target.checked })} />
        Black-owned business self-declaration
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1" checked={draft.displayPermission} onChange={(event) => setDraft({ ...draft, displayPermission: event.target.checked })} />
        Permission to display the materials
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1" checked={draft.privacyAccepted} onChange={(event) => setDraft({ ...draft, privacyAccepted: event.target.checked })} />
        Privacy acknowledgement recorded
      </label>
      {error ? <p className="text-sm text-plum">{error}</p> : null}
      <button type="submit" className="justify-self-start bg-plum px-4 py-2 text-xs uppercase tracking-[0.16em] text-paper">
        Save new brand
      </button>
    </form>
  );
}

function toDraft(brand) {
  return {
    brandName: brand.brandName || "",
    founderName: brand.founderName || "",
    email: brand.email || "",
    city: brand.city || "",
    country: brand.country || "",
    category: brand.category || "OTHER",
    websiteUrl: brand.websiteUrl || "",
    instagramUrl: brand.instagramUrl || "",
    tiktokUrl: brand.tiktokUrl || "",
    description: brand.description || "",
    participationType: brand.participationType || "PHYSICAL_SHOWCASE",
    attendance: brand.attendance || "UNSURE",
    blackOwnedDeclared: Boolean(brand.blackOwnedDeclared),
    displayPermission: Boolean(brand.displayPermission),
    privacyAccepted: true,
    status: brand.status || "PENDING_REVIEW",
    published: Boolean(brand.published),
    exhibitionSpot: brand.exhibitionSpot || "",
    eventIds: [...(brand.eventIds || [])],
  };
}

function toggleId(ids, id) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

function Field({ label, value, onChange }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
    </label>
  );
}

function DraftSelect({ label, value, options, onChange }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal">
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function FilterText({ label, value, onChange }) {
  return (
    <label className="text-xs uppercase tracking-[0.16em]">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-2 text-sm normal-case tracking-normal" />
    </label>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="text-xs uppercase tracking-[0.16em]">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-2 text-sm normal-case tracking-normal">
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
