"use client";

import { useState } from "react";
import { getCommunity, soundLabel } from "@/lib/communities";
import { postJson } from "@/lib/api";
import BrandLogo from "@/components/BrandLogo";
import { merchNotice } from "@/lib/road-server";
import { availabilityLabel, collectionLabel } from "@/lib/wristbands";

function money(cents, currency) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: currency || "EUR" }).format((cents || 0) / 100);
}

export default function WristbandShop({ products }) {
  const [cart, setCart] = useState({});
  const [form, setForm] = useState({
    email: "",
    shipName: "",
    line1: "",
    city: "",
    postalCode: "",
    country: "",
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function setQty(slug, quantity) {
    setCart((current) => ({ ...current, [slug]: quantity }));
  }

  async function submit(event) {
    event.preventDefault();
    const lines = Object.entries(cart)
      .filter(([, quantity]) => quantity > 0)
      .map(([slug, quantity]) => ({ slug, quantity }));
    if (lines.length === 0) {
      setStatus("error");
      setMessage("Choose a wristband first.");
      return;
    }
    setStatus("submitting");
    setMessage("");
    try {
      const result = await postJson("/api/v1/shop/checkout", { ...form, lines });
      if (result.data?.url) {
        window.location.assign(result.data.url);
        return;
      }
      setStatus("success");
      setMessage(result.message);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-10">
      <p className="max-w-2xl border border-plum/30 bg-cream px-4 py-3 text-sm leading-relaxed">{merchNotice}</p>
      <ul className="grid gap-8">
        {products.length === 0 ? <li>Wristbands will appear here when the desk publishes them.</li> : null}
        {products.map((product) => {
          const community = getCommunity(product.communityId);
          const image = product.frontImageUrl || product.photoUrl;
          const status = product.availability || (product.preorder ? "PREORDER" : product.stock > 0 ? "IN_STOCK" : "SOLD_OUT");
          const canBuy = product.purchasable ?? (status === "PREORDER" || product.stock > 0);
          return (
            <li key={product.id} className="grid gap-4 border-t border-charcoal/15 pt-6 md:grid-cols-[12rem_1fr]">
              {image ? (
                <img src={image} alt="" className="aspect-square w-full border border-charcoal/15 bg-cream object-contain" />
              ) : (
                <div className="flex aspect-square items-center justify-center border border-charcoal/15 bg-cream p-6">
                  <BrandLogo mark="symbol" size={96} label="" />
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-lilac">
                  {[collectionLabel(product.collection), community ? soundLabel(community) : "", product.flag, product.limitedEdition ? "Limited" : ""].filter(Boolean).join(" · ")}
                </p>
                <h2 className="mt-2 font-display text-4xl text-plum">{product.name}</h2>
                <p className="mt-3 max-w-xl">{product.description}</p>
                {product.colours?.length ? <p className="mt-3 text-sm">Colours: {product.colours.join(", ")}</p> : null}
                {product.sizes?.length ? <p className="mt-1 text-sm">Sizes: {product.sizes.join(", ")}</p> : null}
                <p className="mt-3 font-serif text-2xl">
                  {money(product.priceCents, product.currency)}
                  {product.compareAtCents > product.priceCents ? (
                    <span className="ml-3 text-base text-muted line-through">{money(product.compareAtCents, product.currency)}</span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm">
                  {availabilityLabel(status) || status}
                  {status === "PREORDER" ? ". This design is not ready to ship." : ""}
                  {canBuy && status !== "PREORDER" ? ` · ${product.stock} available` : ""}
                </p>
                {product.backImageUrl ? <img src={product.backImageUrl} alt="" className="mt-4 h-24 w-24 bg-cream object-contain" /> : null}
                {canBuy ? (
                  <label className="mt-4 block text-xs uppercase tracking-[0.18em]">
                    Quantity
                    <input
                      type="number"
                      min="0"
                      max="4"
                      value={cart[product.slug] || 0}
                      onChange={(event) => setQty(product.slug, Number(event.target.value))}
                      className="mt-2 w-24 border border-charcoal/30 bg-paper px-3 py-2 text-base normal-case tracking-normal"
                    />
                  </label>
                ) : (
                  <p className="mt-4 text-sm">Not available to order.</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <fieldset className="grid max-w-xl gap-4">
        <legend className="font-display text-4xl text-plum">Guest checkout</legend>
        <p className="text-sm">Payment opens on the hosted checkout page. XFRORAVE does not store card numbers. This purchase is merchandise only.</p>
        <div className="h-0 overflow-hidden" aria-hidden="true">
          <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
        </div>
        <Field label="Email" name="email" type="email" value={form.email} onChange={update} />
        <Field label="Name" name="shipName" value={form.shipName} onChange={update} />
        <Field label="Address" name="line1" value={form.line1} onChange={update} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="City" name="city" value={form.city} onChange={update} />
          <Field label="Postcode" name="postalCode" value={form.postalCode} onChange={update} />
          <Field label="Country" name="country" value={form.country} onChange={update} />
        </div>
        {message ? <p className={`text-sm ${status === "error" ? "text-plum" : ""}`} role="status">{message}</p> : null}
        <button type="submit" disabled={status === "submitting"} className="justify-self-start bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper disabled:opacity-60">
          {status === "submitting" ? "Opening checkout" : "Pay on the hosted page"}
        </button>
      </fieldset>
    </form>
  );
}

function Field({ label, name, type = "text", value, onChange }) {
  return (
    <label className="block text-xs uppercase tracking-[0.18em]">
      {label}
      <input name={name} type={type} required value={value} onChange={onChange} className="mt-2 w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal" />
    </label>
  );
}
