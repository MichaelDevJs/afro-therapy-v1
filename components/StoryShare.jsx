"use client";

import { useEffect, useRef, useState } from "react";
import { postJson } from "@/lib/api";
import { brand } from "@/lib/brand";
import { site } from "@/lib/site";

export default function StoryShare({ artist, communityName, referralCode = "" }) {
  const canvasRef = useRef(null);
  const [note, setNote] = useState("");
  const link = `${site.url}/vote/artist/${artist.slug}${referralCode ? `?ref=${referralCode}` : ""}`;

  useEffect(() => {
    if (!referralCode) {
      return;
    }
    postJson("/api/v1/road/shares", { artistSlug: artist.slug, referralCode, website: "" }).catch(() => {});
  }, [artist.slug, referralCode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const context = canvas.getContext("2d");
    const host = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    let cancelled = false;
    const mark = new Image();
    mark.src = brand.assets.wordmark.onLight.src;
    mark.onload = () => {
      if (cancelled) {
        return;
      }
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, 1080, 1920);
      context.fillStyle = "#c4a0ec";
      context.fillRect(0, 0, 1080, 16);
      const drawWidth = 640;
      const drawHeight = drawWidth * (mark.naturalHeight / mark.naturalWidth);
      context.drawImage(mark, 72, 160, drawWidth, drawHeight);
      context.fillStyle = "#1e1e1e";
      context.font = "600 42px Segoe UI, sans-serif";
      context.fillText("ROAD TO THE FLAGSHIP", 72, 420);
      context.font = "600 92px Segoe UI, sans-serif";
      wrap(context, artist.name.toUpperCase(), 72, 760, 936, 100);
      context.font = "32px Segoe UI, sans-serif";
      context.fillStyle = "#737373";
      context.fillText(communityName, 72, 1180);
      context.fillStyle = "#1e1e1e";
      context.font = "32px Georgia, serif";
      wrap(context, "Voting shows demand. It does not guarantee that an artist will be booked.", 72, 1280, 936, 48);
      context.fillStyle = "#c4a0ec";
      context.font = "28px Segoe UI, sans-serif";
      context.fillText(host, 72, 1760);
    };
    return () => {
      cancelled = true;
    };
  }, [artist.name, communityName, site.url]);

  async function file() {
    const blob = await new Promise((resolve) => canvasRef.current.toBlob(resolve, "image/png"));
    return new File([blob], "xfrorave-vote.png", { type: "image/png" });
  }

  function recordShare() {
    postJson("/api/v1/road/shares", { artistSlug: artist.slug, referralCode, website: "" }).catch(() => {});
  }

  async function share() {
    recordShare();
    const image = await file();
    if (navigator.canShare && navigator.canShare({ files: [image] })) {
      await navigator.share({ files: [image], title: artist.name, text: `Vote with ${site.name}. A vote is not a booking.`, url: link });
      setNote("Share sheet opened.");
      return;
    }
    await download(false);
  }

  async function download(record = true) {
    if (record) {
      recordShare();
    }
    const image = await file();
    const url = URL.createObjectURL(image);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = image.name;
    anchor.click();
    URL.revokeObjectURL(url);
    setNote("Story image downloaded.");
  }

  async function copy() {
    recordShare();
    try {
      await navigator.clipboard.writeText(link);
      setNote("Link copied.");
    } catch {
      setNote(link);
    }
  }

  return (
    <div className="grid gap-4">
      <canvas ref={canvasRef} width="1080" height="1920" className="h-auto w-full max-w-xs border border-charcoal/20" aria-label="Instagram story template" />
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={share} className="bg-plum px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-paper">Share</button>
        <button type="button" onClick={download} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em]">Download image</button>
        <button type="button" onClick={copy} className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em]">Copy link</button>
      </div>
      {note ? <p className="text-sm" role="status">{note}</p> : null}
    </div>
  );
}

function wrap(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cursor = y;
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > maxWidth) {
      context.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = next;
    }
  });
  context.fillText(line, x, cursor);
}
