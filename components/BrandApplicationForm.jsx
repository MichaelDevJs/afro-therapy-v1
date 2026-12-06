"use client";

import { useState } from "react";
import { Text } from "@/components/ContactForm";
import { postForm } from "@/lib/api";
import { attendanceOptions, brandCategories, participationTypes } from "@/lib/brands";

const initial = {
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
  blackOwnedDeclared: false,
  displayPermission: false,
  privacyAccepted: false,
  companySite: "",
};

export default function BrandApplicationForm() {
  const [form, setForm] = useState(initial);
  const [logo, setLogo] = useState(null);
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({});

  function update(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setFields({});
    const fileError = validateFiles(logo, products);
    if (fileError) {
      setStatus("error");
      setMessage(fileError);
      return;
    }
    setStatus("submitting");
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.set(key, String(value)));
    data.set("logo", logo);
    products.forEach((file) => data.append("products", file));
    try {
      const result = await postForm("/api/v1/brands/applications", data);
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
      setFields(error.fields || {});
    }
  }

  if (status === "success") {
    return (
      <p className="max-w-xl font-serif text-2xl" role="status">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="grid max-w-xl gap-4" noValidate>
      <div className="h-0 overflow-hidden" aria-hidden="true">
        <label>
          Company site
          <input name="companySite" value={form.companySite} onChange={update} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Text label="Brand name" name="brandName" value={form.brandName} onChange={update} error={fields.brandName} required />
      <Text label="Founder name" name="founderName" value={form.founderName} onChange={update} error={fields.founderName} required />
      <Text label="Business email" name="email" type="email" value={form.email} onChange={update} error={fields.email} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="City" name="city" value={form.city} onChange={update} error={fields.city} required />
        <Text label="Country" name="country" value={form.country} onChange={update} error={fields.country} required />
      </div>
      <Select label="Business category" name="category" value={form.category} onChange={update} options={brandCategories} error={fields.category} />
      <Text label="Website URL" name="websiteUrl" type="url" value={form.websiteUrl} onChange={update} error={fields.websiteUrl} optional />
      <Text label="Instagram URL" name="instagramUrl" type="url" value={form.instagramUrl} onChange={update} error={fields.instagramUrl} optional />
      <Text label="TikTok URL" name="tiktokUrl" type="url" value={form.tiktokUrl} onChange={update} error={fields.tiktokUrl} optional />
      <label className="block text-xs uppercase tracking-[0.18em]">
        Brand description
        <textarea
          name="description"
          value={form.description}
          onChange={update}
          required
          minLength={20}
          rows={6}
          className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
        />
        {fields.description ? <span className="mt-1 block normal-case tracking-normal text-plum">{fields.description}</span> : null}
      </label>
      <FileField
        label="Brand logo"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => setLogo(event.target.files?.[0] || null)}
        error={fields.logo}
        hint="PNG, JPEG or WebP. 5 MB maximum."
      />
      <FileField
        label="Product photographs"
        accept="image/png,image/jpeg,image/webp"
        multiple
        onChange={(event) => setProducts(Array.from(event.target.files || []).slice(0, 6))}
        error={fields.products}
        hint="Up to 6 images. PNG, JPEG or WebP. 5 MB each."
      />
      <Select
        label="Preferred participation type"
        name="participationType"
        value={form.participationType}
        onChange={update}
        options={participationTypes}
        error={fields.participationType}
      />
      <ParticipationNote type={form.participationType} />
      <Select
        label="Ability to attend the festival"
        name="attendance"
        value={form.attendance}
        onChange={update}
        options={attendanceOptions}
        error={fields.attendance}
      />
      <Check
        name="blackOwnedDeclared"
        checked={form.blackOwnedDeclared}
        onChange={update}
        error={fields.blackOwnedDeclared}
      >
        I declare that this is a Black-owned business.
      </Check>
      <Check name="displayPermission" checked={form.displayPermission} onChange={update} error={fields.displayPermission}>
        Afro Therapy may display the logo, photographs and description I submit, on the website and on festival screens.
      </Check>
      <Check name="privacyAccepted" checked={form.privacyAccepted} onChange={update} error={fields.privacyAccepted}>
        I have read the privacy notice and agree to Afro Therapy using these details to review this application.
      </Check>
      {status === "error" ? (
        <p className="text-sm text-plum" role="alert">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="justify-self-start bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep disabled:opacity-60"
      >
        {status === "submitting" ? "Sending" : "Submit the brand"}
      </button>
    </form>
  );
}

function ParticipationNote({ type }) {
  if (type === "PHYSICAL_SHOWCASE") {
    return <p className="text-sm">Physical showcase spots will first prioritise Berlin-based businesses.</p>;
  }
  if (type === "DIGITAL_SCREEN") {
    return <p className="text-sm">Digital recognition is open to selected Black-owned brands across the diaspora.</p>;
  }
  return <p className="text-sm">A commercial partnership is reviewed on its own. Submitting this form does not make the business a paid sponsor.</p>;
}

function Select({ label, name, value, onChange, options, error }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="mt-1 block normal-case tracking-normal text-plum">{error}</span> : null}
    </label>
  );
}

function FileField({ label, hint, error, ...props }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <input {...props} className="mt-2 block w-full text-sm normal-case tracking-normal" />
      {hint ? <span className="mt-1 block normal-case tracking-normal text-charcoal/70">{hint}</span> : null}
      {error ? <span className="mt-1 block normal-case tracking-normal text-plum">{error}</span> : null}
    </label>
  );
}

function Check({ name, checked, onChange, error, children }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name={name} className="mt-1" checked={checked} onChange={onChange} required />
        <span>{children}</span>
      </label>
      {error ? <p className="mt-1 text-sm text-plum">{error}</p> : null}
    </div>
  );
}

function validateFiles(logo, products) {
  if (!logo) {
    return "Add a brand logo.";
  }
  if (products.length === 0) {
    return "Add at least one product photograph.";
  }
  const files = [logo, ...products];
  for (const file of files) {
    if (file.size > 5 * 1024 * 1024) {
      return "Each image must be 5 MB or smaller.";
    }
    if (file.type && !["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      return "Use a PNG, JPEG or WebP image.";
    }
  }
  return "";
}
