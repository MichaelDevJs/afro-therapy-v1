"use client";

import { useState } from "react";
import CommunityChoices from "@/components/CommunityChoices";
import { communityNames } from "@/lib/communities";
import { postJson } from "@/lib/api";

const initial = {
  email: "",
  firstName: "",
  city: "",
  country: "",
  interests: [],
  consent: false,
  website: "",
};

export default function WaitlistForm({ initialInterests = [] }) {
  const [form, setForm] = useState({ ...initial, interests: initialInterests });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({});

  function update(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" && name === "consent" ? checked : value }));
  }

  function toggleInterest(id) {
    setForm((current) => {
      const interests = current.interests.includes(id)
        ? current.interests.filter((item) => item !== id)
        : [...current.interests, id];
      return { ...current, interests };
    });
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    setFields({});
    try {
      const result = await postJson("/api/v1/waitlist", { ...form, interests: communityNames(form.interests) });
      setStatus("success");
      setMessage(result.message);
      setForm({ ...initial, interests: initialInterests });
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
          Website
          <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={fields.email} required />
      <Field label="First name" name="firstName" value={form.firstName} onChange={update} error={fields.firstName} optional />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" name="city" value={form.city} onChange={update} error={fields.city} required />
        <Field label="Country" name="country" value={form.country} onChange={update} error={fields.country} required />
      </div>
      <CommunityChoices selected={form.interests} onToggle={toggleInterest} />
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="consent" className="mt-1" checked={form.consent} onChange={update} required />
        <span>
          I agree to receive announcements and ticket news from XFRORAVE. I can unsubscribe at any time.
        </span>
      </label>
      {fields.consent ? <p className="text-sm text-plum">{fields.consent}</p> : null}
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
        {status === "submitting" ? "Sending" : "Join the waitlist"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", value, onChange, error, required = false, optional = false }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      {optional ? <span className="normal-case tracking-normal text-charcoal/60"> — optional</span> : null}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
      />
      {error ? <span className="mt-1 block normal-case tracking-normal text-plum">{error}</span> : null}
    </label>
  );
}
