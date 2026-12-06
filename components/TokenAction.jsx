"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { postJson } from "@/lib/api";

export default function TokenAction({ mode }) {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const confirm = mode === "confirm";

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const result = await postJson(confirm ? "/api/v1/waitlist/confirm" : "/api/v1/waitlist/unsubscribe", {
        token,
      });
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-6xl leading-none text-plum md:text-8xl">
        {confirm ? "Confirm your place" : "Unsubscribe"}
      </h1>
      <p className="mt-6 max-w-xl text-lg">
        {confirm
          ? "Confirm and we will write when tickets and announcements open."
          : "This removes your email from Afro Therapy announcements."}
      </p>
      {!token ? <p className="mt-8 text-plum">This link is missing a token.</p> : null}
      {token && status !== "success" ? (
        <form onSubmit={submit} className="mt-8">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper hover:bg-plum-deep disabled:opacity-60"
          >
            {status === "submitting" ? "Sending" : confirm ? "Confirm waitlist" : "Unsubscribe"}
          </button>
        </form>
      ) : null}
      {message ? (
        <p className="mt-6 max-w-xl font-serif text-2xl" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
