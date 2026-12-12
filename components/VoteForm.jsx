"use client";

import { useState } from "react";
import { postJson } from "@/lib/api";

export default function VoteForm({ artistSlug, artistName, communityId, referralCode = "" }) {
  const [form, setForm] = useState({
    email: "",
    city: "",
    country: "",
    marketingConsent: false,
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  function update(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const result = await postJson("/api/v1/road/votes", {
        ...form,
        artistSlug,
        communityId,
        referralCode,
      });
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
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
      <p className="text-sm">One vote for {artistName} in this community. You can change it later. Confirming your email is separate from marketing mail.</p>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Email
        <input name="email" type="email" required value={form.email} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs uppercase tracking-[0.18em]">
          City — optional
          <input name="city" value={form.city} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
        </label>
        <label className="block text-xs uppercase tracking-[0.18em]">
          Country — optional
          <input name="country" value={form.country} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="marketingConsent" className="mt-1" checked={form.marketingConsent} onChange={update} />
        <span>Also send me XFRORAVE announcements. This is optional and is not required to vote.</span>
      </label>
      {status === "error" ? <p className="text-sm text-plum" role="alert">{message}</p> : null}
      <button type="submit" disabled={status === "submitting"} className="justify-self-start bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep disabled:opacity-60">
        {status === "submitting" ? "Sending" : "Cast vote"}
      </button>
    </form>
  );
}
