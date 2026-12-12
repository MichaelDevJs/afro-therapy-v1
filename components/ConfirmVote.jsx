"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { postJson } from "@/lib/api";
import VoteNotice from "@/components/VoteNotice";

function ConfirmVoteForm() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    try {
      const result = await postJson("/api/v1/road/votes/confirm", { token });
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-6xl leading-none text-plum md:text-8xl">Confirm your vote</h1>
      <div className="mt-6">
        <VoteNotice />
      </div>
      {!token ? <p className="mt-8 text-plum">This link is missing a token.</p> : null}
      {token && status !== "success" ? (
        <form onSubmit={submit} className="mt-8">
          <button type="submit" disabled={status === "submitting"} className="bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper disabled:opacity-60">
            {status === "submitting" ? "Sending" : "Confirm email"}
          </button>
        </form>
      ) : null}
      {message ? <p className="mt-6 max-w-xl font-serif text-2xl" role="status">{message}</p> : null}
    </div>
  );
}

export default function ConfirmVote() {
  return (
    <Suspense>
      <ConfirmVoteForm />
    </Suspense>
  );
}
