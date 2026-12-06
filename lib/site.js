export const site = {
  name: "Afro Therapy",
  slogan: "We all need some.",
  domain: "https://afro-therapy.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://afro-therapy.com",
  email: "info@afro-therapy.com",
  description:
    "Afro Therapy is an independent festival and entertainment brand for African, Caribbean and global Black sounds. Flagship event: AFRO THERAPY ++, Berlin 2027.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/sounds", label: "Our Sounds" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
];

export const footerLinks = [
  { href: "/talent", label: "Artists & DJs" },
  { href: "/creators", label: "Creators & Dancers" },
  { href: "/partners", label: "Partnerships" },
  { href: "/brands", label: "Black-owned brands" },
  { href: "/contact", label: "Contact" },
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
  "/sounds",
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
