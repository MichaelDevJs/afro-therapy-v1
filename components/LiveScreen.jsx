"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { site } from "@/lib/site";

function lightBackground(hex) {
  const value = (hex || "").replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(value)) {
    return false;
  }
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 > 170;
}

function remaining(target, now) {
  const delta = new Date(target).getTime() - now;
  if (!Number.isFinite(delta) || delta <= 0) {
    return "Now";
  }
  const total = Math.floor(delta / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  return `${hours}h ${minutes}m ${seconds}s`;
}

function pickAsset(slide, mobile, reduced) {
  if (!slide) {
    return null;
  }
  if (reduced && slide.still) {
    return slide.still;
  }
  if (mobile && slide.mobile) {
    return slide.mobile;
  }
  if (reduced && slide.desktop?.kind === "VIDEO") {
    return slide.still || null;
  }
  return slide.desktop || null;
}

function FallbackHero() {
  return (
    <section className="border-b border-charcoal/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.32em] text-lilac">{site.positioning}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-charcoal md:text-7xl">{site.flagship}</h1>
        <p className="mt-6 max-w-xl font-serif text-2xl text-charcoal md:text-4xl">{site.slogan}</p>
        <p className="mt-6 max-w-xl text-lg text-muted">{site.philosophy}</p>
        <p className="mt-4 max-w-xl text-sm text-muted">Berlin is the first flagship market. The date, venue, capacity and lineup are not confirmed.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#waitlist" className="bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Join the waitlist
          </a>
          <Link href="/events/afro-therapy-2027-berlin" className="border border-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]">
            The flagship
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function LiveScreen({ initial, channel = "WEBSITE_HERO", preview = false, framed = false }) {
  const [playlist, setPlaylist] = useState(initial || { slides: [] });
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [now, setNow] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPlaylist(initial || { slides: [] });
    setIndex(0);
  }, [initial]);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const apply = () => {
      setReduced(motion.matches);
      setMobile(narrow.matches);
    };
    apply();
    motion.addEventListener("change", apply);
    narrow.addEventListener("change", apply);
    return () => {
      motion.removeEventListener("change", apply);
      narrow.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (preview) {
      return undefined;
    }
    let ignore = false;
    fetch(`/api/v1/screen/${channel}`, { cache: "no-store", headers: { Accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => {
        if (ignore || !body?.data) {
          return;
        }
        if (channel === "STAGE_SCREEN" && body.data.slides?.length) {
          localStorage.setItem("xfrorave-stage-screen", JSON.stringify(body.data));
        }
        setPlaylist(body.data);
      })
      .catch(() => {
        if (ignore || channel !== "STAGE_SCREEN") {
          return;
        }
        try {
          const cached = localStorage.getItem("xfrorave-stage-screen");
          if (cached) {
            setPlaylist(JSON.parse(cached));
          }
        } catch {
          localStorage.removeItem("xfrorave-stage-screen");
        }
      });
    return () => {
      ignore = true;
    };
  }, [channel, preview]);

  const slides = playlist?.slides || [];
  const slide = slides[index] || slides[0] || null;

  useEffect(() => {
    if (!slide || reduced || slides.length < 2) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, slide.durationMs || 8000);
    return () => clearTimeout(timer);
  }, [slide, reduced, slides.length, index]);

  useEffect(() => {
    if (!slide?.countdownAt || reduced) {
      return undefined;
    }
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [slide?.countdownAt, reduced]);

  useEffect(() => {
    if (slides.length < 2) {
      return undefined;
    }
    const upcoming = slides[(index + 1) % slides.length];
    const asset = pickAsset(upcoming, mobile, reduced);
    if (asset?.kind === "IMAGE" && asset.url) {
      const image = new Image();
      image.src = asset.url;
    }
  }, [index, slides, mobile, reduced]);

  if (!slide) {
    if (channel === "WEBSITE_HERO" && !preview) {
      return <FallbackHero />;
    }
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 bg-charcoal px-6 text-white">
        <BrandLogo mark="symbol" tone="onDark" size={96} />
        <p className="text-sm uppercase tracking-[0.18em]">This screen has no published playlist.</p>
      </div>
    );
  }

  const light = lightBackground(slide.background);
  const asset = pickAsset(slide, mobile, reduced);
  const next = slides.length > 1 ? pickAsset(slides[(index + 1) % slides.length], mobile, reduced) : null;
  const fit = slide.position === "CONTAIN" || slide.position === "CENTER" ? "object-contain" : "object-cover";
  const ink = light ? "text-charcoal" : "text-white";
  const logoTone = light ? "onLight" : "onDark";
  const showVideo = asset?.kind === "VIDEO" && asset.url && !reduced;

  function go(step) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }

  const ctaClass = light
    ? "bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white"
    : "bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal";

  return (
    <section
      key={slide.id}
      className={`relative overflow-hidden ${framed ? "aspect-video" : channel === "STAGE_SCREEN" ? "min-h-screen" : "min-h-[70vh] md:min-h-[82vh]"}`}
      style={{ background: slide.background || "#111111", animation: slide.transition === "FADE" && !reduced ? "screen-in 480ms ease" : undefined }}
      aria-roledescription="carousel"
      aria-label="XFRORAVE screen"
    >
      {showVideo ? (
        <video key={asset.url} className={`absolute inset-0 h-full w-full ${fit}`} src={asset.url} muted playsInline autoPlay loop={slides.length === 1} />
      ) : null}
      {!showVideo && asset?.url ? <img src={asset.url} alt="" className={`absolute inset-0 h-full w-full ${fit}`} /> : null}
      {next?.kind === "VIDEO" && next.url && !reduced ? <video src={next.url} preload="auto" muted playsInline className="hidden" /> : null}
      <div className={`relative z-10 flex h-full flex-col justify-end px-5 py-8 md:px-10 md:py-12 ${ink} ${framed ? "" : "min-h-[70vh] md:min-h-[82vh]"} ${channel === "STAGE_SCREEN" && !framed ? "min-h-screen" : ""}`}>
        <div className="mb-auto flex items-start justify-between gap-6">
          {slide.showWordmark === false ? <span /> : <BrandLogo mark="wordmark" tone={logoTone} className="h-7 md:h-10" label="" />}
          {slide.showSymbol ? <BrandLogo mark="symbol" tone={logoTone} className="h-16 md:h-24" label="" /> : null}
        </div>
        <div className="max-w-3xl">
          {slide.headline ? <h1 className="mt-3 text-4xl font-semibold leading-[0.95] tracking-tight md:text-7xl">{slide.headline}</h1> : null}
          {slide.description ? <p className="mt-4 max-w-xl text-lg">{slide.description}</p> : null}
          {slide.overlay ? <p className="mt-3 text-sm uppercase tracking-[0.16em]">{slide.overlay}</p> : null}
          {slide.countdownAt && ready ? <p className="mt-4 font-serif text-3xl">{remaining(slide.countdownAt, now || Date.now())}</p> : null}
          {slide.ctaLabel && slide.ctaHref ? (
            <div className="mt-8">
              {slide.ctaHref.startsWith("/") ? (
                <Link href={slide.ctaHref} className={ctaClass}>{slide.ctaLabel}</Link>
              ) : (
                <a href={slide.ctaHref} className={ctaClass} rel="noopener noreferrer">{slide.ctaLabel}</a>
              )}
            </div>
          ) : null}
        </div>
        <p className="sr-only" aria-live="polite">{slide.headline || slide.kind}</p>
      </div>
      {slides.length > 1 ? (
        <>
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={`absolute left-3 top-1/2 z-20 -translate-y-1/2 opacity-50 transition-opacity hover:opacity-100 md:left-5 ${ink}`}>
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M15 5 L8 12 L15 19" />
            </svg>
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)} className={`absolute right-3 top-1/2 z-20 -translate-y-1/2 opacity-50 transition-opacity hover:opacity-100 md:right-5 ${ink}`}>
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M9 5 L16 12 L9 19" />
            </svg>
          </button>
        </>
      ) : null}
    </section>
  );
}
