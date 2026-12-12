import { brand } from "./brand";

export const site = {
  name: brand.name,
  short: brand.short,
  flagship: brand.flagship,
  slogan: brand.slogan,
  positioning: brand.positioning,
  philosophy: brand.philosophy,
  domain: brand.url,
  url: brand.url,
  email: brand.email,
  description: brand.description,
};

export const nav = [
  { href: "/events", label: "Events" },
  { href: "/sounds", label: "Sounds" },
  { href: "/vote", label: "Vote" },
  { href: "/wristbands", label: "Wristbands" },
  { href: "/music", label: "Discover" },
];

export const secondaryNav = [
  { href: "/talent", label: "Artists & DJs" },
  { href: "/music/sessions", label: "Sessions" },
  { href: "/music/playlists", label: "Playlists" },
  { href: "/community", label: "Work With Us" },
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partnerships" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  ...secondaryNav,
  { href: "/waitlist", label: "Waitlist" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/brands", label: "Showcases" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/impressum", label: "Impressum" },
  { href: "/terms", label: "Applicable Terms" },
];

export const enquiryCategories = [
  { value: "GENERAL", label: "General" },
  { value: "ARTIST_BOOKINGS", label: "Artist bookings" },
  { value: "DJ_BOOKINGS", label: "DJ bookings" },
  { value: "TALENT", label: "Talent" },
  { value: "CREATOR_PARTNERSHIPS", label: "Creator partnerships" },
  { value: "SPONSORSHIPS", label: "Sponsorships" },
  { value: "PRODUCTION", label: "Production" },
  { value: "MEDIA", label: "Media" },
];

export const creatorRoles = [
  { value: "INFLUENCER", label: "Influencer" },
  { value: "CREATOR", label: "Content creator" },
  { value: "DANCER", label: "Dancer" },
  { value: "PROMOTER", label: "Promoter" },
];

export const talentRoles = [
  { value: "ARTIST", label: "Artist" },
  { value: "DJ", label: "DJ" },
  { value: "DANCER", label: "Dancer" },
  { value: "PHOTOGRAPHER", label: "Photographer" },
  { value: "VIDEOGRAPHER", label: "Videographer" },
];

export const publicPaths = [
  "/",
  "/events",
  "/music",
  "/music/playlists",
  "/music/sessions",
  "/sounds",
  "/vote",
  "/leaderboard",
  "/wristbands",
  "/waitlist",
  "/community",
  "/creators",
  "/talent",
  "/partners",
  "/brands",
  "/about",
  "/contact",
  "/privacy",
  "/impressum",
  "/terms",
];
