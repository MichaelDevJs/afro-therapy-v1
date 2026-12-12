"use client";

import { useState } from "react";
import { communities } from "@/lib/communities";
import { postJson } from "@/lib/api";

export default function NominationForm({ communityId = "" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    communityId: communityId || communities[0]?.id || "",
    note: "",
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const result = await postJson("/api/v1/road/nominations", form);
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  if (status === "success") {
    return <p className="max-w-xl font-serif text-2xl" role="status">{message}</p>;
  }

  return (
    <form onSubmit={submit} className="grid max-w-xl gap-4">
      <div className="h-0 overflow-hidden" aria-hidden="true">
        <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
      </div>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Artist name
        <input name="name" required value={form.name} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Your email
        <input name="email" type="email" required value={form.email} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Community
        <select name="communityId" value={form.communityId} onChange={update} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal">
          {communities.map((community) => (
            <option key={community.id} value={community.id}>
              {community.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-xs uppercase tracking-[0.18em]">
        Note — optional
        <textarea name="note" value={form.note} onChange={update} rows={4} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
      </label>
      <p className="text-sm">Nominations stay private until the team publishes them. A nomination is not a booking.</p>
      {status === "error" ? <p className="text-sm text-plum" role="alert">{message}</p> : null}
      <button type="submit" disabled={status === "submitting"} className="justify-self-start bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper disabled:opacity-60">
        {status === "submitting" ? "Sending" : "Nominate"}
      </button>
    </form>
  );
}
