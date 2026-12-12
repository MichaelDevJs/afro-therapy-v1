"use client";

import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import BrandsDesk from "@/components/BrandsDesk";
import RoadDesk from "@/components/RoadDesk";
import ScreenStudio from "@/components/ScreenStudio";
import MusicDesk from "@/components/MusicDesk";
import { communities, communityLabel } from "@/lib/communities";

const TOKEN_KEY = "afrotherapy-admin-token";

export default function AdminDesk() {
  const [password, setPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [overview, setOverview] = useState(null);
  const [waitlist, setWaitlist] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [section, setSection] = useState("preview");
  const [token, setToken] = useState("");

  async function load(activeToken) {
    const [summary, people, messages, forms] = await Promise.all([
      adminGet("/api/v1/admin/overview", activeToken),
      adminGet("/api/v1/admin/waitlist", activeToken),
      adminGet("/api/v1/admin/contacts", activeToken),
      adminGet("/api/v1/admin/applications", activeToken),
    ]);
    setOverview(summary.data);
    setWaitlist(people.data || []);
    setContacts(messages.data || []);
    setApplications(forms.data || []);
    setReady(true);
  }

  async function signIn(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/v1/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ password }),
      });
      const type = response.headers.get("content-type") || "";
      if (!type.includes("application/json")) {
        throw new Error("The desk could not reach the API.");
      }
      const body = await response.json();
      if (!response.ok || !body.success) {
        throw new Error(body.message || "Could not open the desk.");
      }
      const nextToken = body.data.token;
      sessionStorage.setItem(TOKEN_KEY, nextToken);
      setToken(nextToken);
      setPassword("");
      await load(nextToken);
    } catch (signInError) {
      setError(signInError.message);
    }
  }

  function signOut() {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setReady(false);
  }

  if (!ready) {
    return (
      <form onSubmit={signIn} noValidate className="mx-auto grid max-w-md gap-4 px-5 py-16">
        <BrandLogo mark="symbol" size={48} />
        <p className="text-xs uppercase tracking-[0.28em]">Desk</p>
        <h1 className="font-display text-6xl leading-none text-plum">Preview</h1>
        <p>Waitlist, enquiries, applications, Black-owned brands, playlists and DJ sessions saved in the XFRORAVE database.</p>
        <label className="grid gap-2 text-xs uppercase tracking-[0.18em]">
          Password
          <input
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full border border-charcoal/30 bg-paper px-3 py-3 text-base normal-case tracking-normal"
            style={{ textTransform: "none" }}
            autoComplete="current-password"
            spellCheck={false}
          />
        </label>
        {error ? <p className="text-sm text-plum">{error}</p> : null}
        <button type="submit" className="justify-self-start bg-plum px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
          Open the desk
        </button>
      </form>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[14rem_1fr]">
      <aside>
        <BrandLogo mark="symbol" size={40} />
        <p className="mt-4 text-xs uppercase tracking-[0.28em]">Desk</p>
        <nav aria-label="Desk sections" className="mt-4 flex gap-2 md:flex-col">
          <DeskLink active={section === "preview"} onClick={() => setSection("preview")}>Preview</DeskLink>
          <DeskLink active={section === "music"} onClick={() => setSection("music")}>Music & Sessions</DeskLink>
          <DeskLink active={section === "brands"} onClick={() => setSection("brands")}>Brands & Businesses</DeskLink>
          <DeskLink active={section === "road"} onClick={() => setSection("road")}>Road to XFRORAVE +</DeskLink>
          <DeskLink active={section === "screen"} onClick={() => setSection("screen")}>Screen Studio</DeskLink>
        </nav>
        <button type="button" onClick={signOut} className="mt-6 border border-charcoal px-4 py-2 text-xs uppercase tracking-[0.16em]">
          Close
        </button>
      </aside>
      {section === "road" ? (
        <RoadDesk token={token} onUnauthorized={signOut} />
      ) : section === "screen" ? (
        <ScreenStudio token={token} onUnauthorized={signOut} />
      ) : section === "brands" ? (
        <BrandsDesk token={token} onUnauthorized={signOut} />
      ) : section === "music" ? (
        <MusicDesk token={token} onUnauthorized={signOut} />
      ) : (
      <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-6xl leading-none text-plum">Preview</h1>
      </div>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Stat label="Waitlist" value={overview?.waitlist ?? 0} />
        <Stat label="Enquiries" value={overview?.contacts ?? 0} />
        <Stat label="Applications" value={overview?.applications ?? 0} />
        <Stat label="Brands" value={overview?.brands ?? 0} />
        <Stat label="Playlists" value={overview?.playlists ?? 0} />
        <Stat label="Sessions" value={overview?.sessions ?? 0} />
      </dl>

      <Section title="Audience">
        <p className="max-w-2xl">
          Waitlist signups grouped by the musical community they chose. Unsubscribed addresses are left out.
        </p>
        <Table
          empty="No communities are configured."
          columns={["Community", "Signups"]}
          rows={communities.map((community) => [
            communityLabel(community.name),
            String(
              waitlist.filter(
                (row) => row.status !== "UNSUBSCRIBED" && (row.interests || []).includes(community.name),
              ).length,
            ),
          ])}
        />
      </Section>

      <Section title="Waitlist">
        <Table
          empty="No one is on the waitlist yet."
          columns={["Email", "Name", "City", "Country", "Status", "Sounds", "Consent"]}
          rows={waitlist.map((row) => [
            row.email,
            row.firstName || "—",
            row.city,
            row.country,
            row.status,
            (row.interests || []).map(communityLabel).join(", ") || "—",
            formatWhen(row.consentAt),
          ])}
        />
      </Section>
      <Section title="Enquiries">
        <Table
          empty="No enquiries yet."
          columns={["When", "Name", "Email", "Category", "Subject", "Message"]}
          rows={contacts.map((row) => [
            formatWhen(row.createdAt),
            row.name,
            row.email,
            row.category,
            row.subject,
            row.message,
          ])}
        />
      </Section>
      <Section title="Applications">
        <Table
          empty="No applications yet."
          columns={["When", "Name", "Email", "Type", "Communities", "City", "Link", "Message"]}
          rows={applications.map((row) => [
            formatWhen(row.createdAt),
            row.name,
            row.email,
            row.applicationType,
            (row.communities || []).map(communityLabel).join(", ") || "—",
            [row.city, row.country].filter(Boolean).join(", ") || "—",
            row.link || "—",
            row.message,
          ])}
        />
      </Section>
      </div>
      )}
    </div>
  );
}

function DeskLink({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`px-3 py-2 text-left text-xs uppercase tracking-[0.14em] ${active ? "bg-plum text-paper" : "border border-charcoal/20"}`}
    >
      {children}
    </button>
  );
}

async function adminGet(path, token) {
  const response = await fetch(path, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
  });
  const body = await response.json();
  if (!response.ok || body.success === false) {
    throw new Error(body.message || "The desk could not load.");
  }
  return body;
}

function Stat({ label, value }) {
  return (
    <div className="border border-charcoal/20 bg-cream px-4 py-5">
      <dt className="text-xs uppercase tracking-[0.18em]">{label}</dt>
      <dd className="mt-2 font-display text-5xl text-plum">{value}</dd>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-4xl text-plum">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Table({ columns, rows, empty }) {
  if (rows.length === 0) {
    return <p className="mt-3">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto border border-charcoal/20">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-cream">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-3 py-3 text-xs uppercase tracking-[0.14em]">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-charcoal/15 align-top">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="max-w-xs px-3 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatWhen(value) {
  if (!value) {
    return "—";
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsed);
}
