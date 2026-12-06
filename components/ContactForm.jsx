"use client";

import { useState } from "react";
import { postJson } from "@/lib/api";
import { enquiryCategories } from "@/lib/site";

const initial = {
  name: "",
  email: "",
  organisation: "",
  category: "GENERAL",
  subject: "",
  message: "",
  privacyAccepted: false,
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState({});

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
      const result = await postJson("/api/v1/contact", form);
      setStatus("success");
      setMessage(result.message);
      setForm(initial);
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
      <Text
        label="Company or artist name"
        name="organisation"
        value={form.organisation}
        onChange={update}
        error={fields.organisation}
        optional
      />
      <label className="block text-xs uppercase tracking-[0.18em]">
        Enquiry
        <select
          name="category"
          value={form.category}
          onChange={update}
          className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
        >
          {enquiryCategories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </label>
      <Text label="Subject" name="subject" value={form.subject} onChange={update} error={fields.subject} required />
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
        <span>I have read the privacy notice and agree to Afro Therapy using these details to reply.</span>
      </label>
      {fields.privacyAccepted ? <p className="text-sm text-plum">{fields.privacyAccepted}</p> : null}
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
        {status === "submitting" ? "Sending" : "Send message"}
      </button>
    </form>
  );
}

export function Honeypot({ value, onChange }) {
  return (
    <div className="h-0 overflow-hidden" aria-hidden="true">
      <label>
        Website
        <input name="website" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function Text({ label, name, type = "text", value, onChange, error, required = false, optional = false }) {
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
