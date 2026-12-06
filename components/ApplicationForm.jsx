"use client";

import { useState } from "react";
import CommunityChoices from "@/components/CommunityChoices";
import { Honeypot, Text } from "@/components/ContactForm";
import { communityNames } from "@/lib/communities";
import { postJson } from "@/lib/api";

export default function ApplicationForm({ roles, submitLabel, includeCommunities = true }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    applicationType: roles[0]?.value || "",
    communities: [],
    organisation: "",
    city: "",
    country: "",
    link: "",
    message: "",
    privacyAccepted: false,
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({});

  function toggleCommunity(id) {
    setForm((current) => {
      const communities = current.communities.includes(id)
        ? current.communities.filter((item) => item !== id)
        : [...current.communities, id];
      return { ...current, communities };
    });
  }

  function update(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    setFields({});
    try {
      const result = await postJson("/api/v1/applications", {
        ...form,
        communities: includeCommunities ? communityNames(form.communities) : [],
      });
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
      <Honeypot value={form.website} onChange={update} />
      <Text label="Name" name="name" value={form.name} onChange={update} error={fields.name} required />
      <Text label="Email" name="email" type="email" value={form.email} onChange={update} error={fields.email} required />
      <label className="block text-xs uppercase tracking-[0.18em]">
        I am applying as
        <select
          name="applicationType"
          value={form.applicationType}
          onChange={update}
          className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
        >
          {roles.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
      </label>
      {includeCommunities ? (
        <CommunityChoices
          legend="Communities — optional"
          selected={form.communities}
          onToggle={toggleCommunity}
        />
      ) : null}
      <Text label="Artist, collective or company" name="organisation" value={form.organisation} onChange={update} optional />
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="City" name="city" value={form.city} onChange={update} optional />
        <Text label="Country" name="country" value={form.country} onChange={update} optional />
      </div>
      <Text label="Link" name="link" type="url" value={form.link} onChange={update} error={fields.link} optional />
      <label className="block text-xs uppercase tracking-[0.18em]">
        Message
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          required
          rows={6}
          className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
        />
        {fields.message ? <span className="mt-1 block normal-case tracking-normal text-plum">{fields.message}</span> : null}
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          name="privacyAccepted"
          className="mt-1"
          checked={form.privacyAccepted}
          onChange={update}
          required
        />
        <span>I have read the privacy notice and agree to Afro Therapy using these details to review this application.</span>
      </label>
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
        {status === "submitting" ? "Sending" : submitLabel}
      </button>
    </form>
  );
}
