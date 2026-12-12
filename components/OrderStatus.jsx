"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { merchNotice } from "@/lib/road-server";

function money(cents, currency) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: currency || "EUR" }).format((cents || 0) / 100);
}

export default function OrderStatus() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const sessionId = params.get("session_id") || "";
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      return;
    }
    const query = new URLSearchParams({ token });
    if (sessionId) {
      query.set("sessionId", sessionId);
    }
    fetch(`/api/v1/shop/orders?${query.toString()}`, { headers: { Accept: "application/json" } })
      .then((response) => response.json())
      .then((body) => {
        if (!body.success) {
          throw new Error(body.message || "This order link is not valid.");
        }
        setOrder(body.data);
      })
      .catch((error) => setMessage(error.message));
  }, [token, sessionId]);

  if (!token) {
    return <p>This order link is missing a token.</p>;
  }
  if (message) {
    return <p className="text-plum">{message}</p>;
  }
  if (!order) {
    return <p>Loading the order.</p>;
  }

  return (
    <div className="max-w-xl">
      <p className="border border-plum/30 bg-cream px-4 py-3 text-sm">{order.notice || merchNotice}</p>
      <p className="mt-6 text-xs uppercase tracking-[0.18em]">{order.status}</p>
      <p className="mt-2 font-serif text-3xl">{money(order.totalCents, order.currency)}</p>
      <ul className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
        {(order.lines || []).map((line) => (
          <li key={line.name} className="py-3">
            <p>{line.quantity} × {line.name}</p>
            {line.wristbandCodes ? <p className="text-sm">Wristband {line.wristbandCodes}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
