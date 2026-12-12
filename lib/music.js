import { getCommunity } from "@/lib/communities";

export const musicCountries = [
  { code: "AO", name: "Angola" },
  { code: "BE", name: "Belgium" },
  { code: "BR", name: "Brazil" },
  { code: "CV", name: "Cabo Verde" },
  { code: "CI", name: "Côte d'Ivoire" },
  { code: "DM", name: "Dominica" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany" },
  { code: "GH", name: "Ghana" },
  { code: "GP", name: "Guadeloupe" },
  { code: "HT", name: "Haiti" },
  { code: "JM", name: "Jamaica" },
  { code: "KE", name: "Kenya" },
  { code: "MQ", name: "Martinique" },
  { code: "MZ", name: "Mozambique" },
  { code: "NL", name: "Netherlands" },
  { code: "NG", name: "Nigeria" },
  { code: "PT", name: "Portugal" },
  { code: "SN", name: "Senegal" },
  { code: "ZA", name: "South Africa" },
  { code: "TZ", name: "Tanzania" },
  { code: "TT", name: "Trinidad and Tobago" },
  { code: "CD", name: "DR Congo" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
].sort((left, right) => left.name.localeCompare(right.name));

const SPOTIFY_ID = /^[A-Za-z0-9]{22}$/;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

export function countryFlag(code) {
  if (!/^[A-Z]{2}$/.test(code || "")) {
    return "";
  }
  return String.fromCodePoint(...code.split("").map((character) => 127397 + character.charCodeAt(0)));
}

export function countryName(code) {
  return musicCountries.find((country) => country.code === code)?.name || "";
}

export function mediaSrc(url) {
  if (typeof url !== "string") {
    return "";
  }
  return /^\/api\/v1\/media\/[0-9a-f-]{36}\.(png|jpg|webp)$/i.test(url) ? url : "";
}

export function safeLink(value) {
  if (!value) {
    return "";
  }
  try {
    const url = new URL(String(value).trim());
    if (url.protocol !== "https:") {
      return "";
    }
    return url.toString();
  } catch {
    return "";
  }
}

export function spotifyPlaylistId(value) {
  try {
    const url = new URL(String(value).trim());
    if (url.protocol !== "https:") {
      return null;
    }
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "open.spotify.com") {
      return null;
    }
    const match = url.pathname.match(/\/playlist\/([A-Za-z0-9]{22})\/?$/);
    return match && SPOTIFY_ID.test(match[1]) ? match[1] : null;
  } catch {
    return null;
  }
}

export function spotifyListenUrl(value) {
  const id = spotifyPlaylistId(value);
  return id ? `https://open.spotify.com/playlist/${id}` : "";
}

export function spotifyEmbedUrl(value) {
  const id = spotifyPlaylistId(value);
  return id ? `https://open.spotify.com/embed/playlist/${id}` : "";
}

export function youtubeVideoId(value) {
  try {
    const url = new URL(String(value).trim());
    if (url.protocol !== "https:") {
      return null;
    }
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean);
      return id.length === 1 && YOUTUBE_ID.test(id[0]) ? id[0] : null;
    }
    if (!["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)) {
      return null;
    }
    if (url.pathname === "/watch" || url.pathname === "/watch/") {
      const id = url.searchParams.get("v");
      return id && YOUTUBE_ID.test(id) ? id : null;
    }
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length === 2 && ["embed", "shorts", "live", "v"].includes(parts[0]) && YOUTUBE_ID.test(parts[1])) {
      return parts[1];
    }
    return null;
  } catch {
    return null;
  }
}

export function youtubeWatchUrl(value) {
  const id = youtubeVideoId(value);
  return id ? `https://www.youtube.com/watch?v=${id}` : "";
}

export function youtubeEmbedUrl(value) {
  const id = youtubeVideoId(value);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : "";
}

export function formatMusicDate(value) {
  if (!value) {
    return "";
  }
  const parsed = new Date(String(value).length > 10 ? value : `${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(parsed);
}

export function sessionLabel(number) {
  const parsed = Number(number);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return "Session";
  }
  return `Session ${String(parsed).padStart(3, "0")}`;
}

export function playlistIsLive(playlist) {
  return playlist?.status === "PUBLISHED";
}

export function sessionIsLive(session) {
  return session?.status === "PUBLISHED" && session?.djPermission === "GRANTED" && session?.rightsStatus === "CLEARED";
}

export function presentPlaylist(playlist) {
  return {
    id: playlist.id || playlist.title,
    title: playlist.title || "Untitled playlist",
    description: playlist.description || "",
    community: getCommunity(playlist.communityId),
    spotifyUrl: playlist.spotifyUrl || "",
    coverUrl: mediaSrc(playlist.coverUrl),
    featured: Boolean(playlist.featured),
    artists: (playlist.artists || []).filter((artist) => artist?.name?.trim()),
  };
}

export function presentSession(session) {
  const dj = session.dj?.name ? session.dj : { name: session.djName || "", link: session.djLink || "" };
  return {
    id: session.id || session.sessionNumber,
    sessionNumber: Number(session.sessionNumber),
    title: session.title || "Untitled session",
    dj,
    communities: (session.communityIds || []).map((id) => getCommunity(id)).filter(Boolean),
    countryFlag: session.countryFlag || countryFlag(session.countryCode),
    countryName: session.countryName || countryName(session.countryCode),
    thumbnailUrl: mediaSrc(session.thumbnailUrl),
    youtubeUrl: session.youtubeUrl || "",
    duration: session.duration || "",
    tracklist: session.tracklist || "",
    recordedOn: session.recordedOn || "",
    publicationDate: session.publicationDate || "",
    featured: Boolean(session.featured),
  };
}

export function trackLines(tracklist) {
  return String(tracklist || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}
