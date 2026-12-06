"use client";

import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";

export default function BrandDirectory() {
  const [brands, setBrands] = useState([]);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/v1/brands", { headers: { Accept: "application/json" } });
        const body = await response.json();
        if (!response.ok || body.success === false) {
          throw new Error(body.message || "Unavailable");
        }
        if (!cancelled) {
          setBrands(body.data || []);
          setState("ready");
        }
      } catch {
        if (!cancelled) {
          setState("error");
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "loading") {
    return <p>Loading published brands.</p>;
  }
  if (state === "error") {
    return <p>The published brand list is unavailable right now. The application form below is still open.</p>;
  }
  if (brands.length === 0) {
    return <p>No brands are published yet. Applications are open below.</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {brands.map((brand) => {
        const logo = (brand.assets || []).find((asset) => asset.kind === "LOGO");
        return (
          <li key={brand.id}>
            <BrandMark brand={brand} logoUrl={logo?.path} />
          </li>
        );
      })}
    </ul>
  );
}
