export const communities = [
  {
    id: "west-therapy",
    name: "West Therapy",
    screen: "WEST",
    sounds: "Afrobeats, Afropop, Street Pop and Ghanaian/Nigerian sounds.",
    genres: ["Afrobeats", "Afropop", "Street Pop"],
    countries: ["Nigeria", "Ghana"],
  },
  {
    id: "south-therapy",
    name: "South Therapy",
    screen: "SOUTH",
    sounds: "Amapiano, Sgija and Private School Piano.",
    genres: ["Amapiano", "Sgija", "Private School Piano"],
    countries: ["South Africa"],
  },
  {
    id: "east-therapy",
    name: "East Therapy",
    sounds: "Bongo Flava, Gengetone, Arbantone and East African sounds.",
    genres: ["Bongo Flava", "Gengetone", "Arbantone"],
    countries: ["Kenya", "Tanzania"],
  },
  {
    id: "afro-electronic-therapy",
    name: "Afro Electronic Therapy",
    screen: "AFROTRONIC",
    sounds: "Afro House, Afro Tech, Gqom and 3-Step.",
    genres: ["Afro House", "Afro Tech", "Gqom", "3-Step"],
    countries: [],
    region: "Pan-African and diaspora",
  },
  {
    id: "francophone-therapy",
    name: "Francophone Therapy",
    screen: "FRENCH",
    sounds: "Congolese, Ivorian and French diaspora sounds, Ndombolo and Coupé-Décalé.",
    genres: ["Ndombolo", "Coupé-Décalé"],
    countries: ["DR Congo", "Côte d'Ivoire", "France"],
  },
  {
    id: "lusophone-therapy",
    name: "Lusophone Therapy",
    screen: "ATLANTIC",
    sounds: "Kuduro, Semba, Kizomba and Portuguese-speaking African sounds.",
    genres: ["Kuduro", "Semba", "Kizomba"],
    countries: ["Angola", "Mozambique", "Cabo Verde", "Portugal"],
  },
  {
    id: "brasil-therapy",
    slug: "brasil-therapy",
    name: "BRASIL THERAPY",
    flag: "🇧🇷",
    sounds: "Baile Funk, Funk Carioca, Funk Mandrake, Funk 150 BPM, Brazilian Phonk and Afro-Brazilian sounds.",
    description: "From Rio to Berlin — celebrating Brazilian funk, Afro-Brazilian culture and the Brazilian diaspora across Europe.",
    genres: ["Baile Funk", "Funk Carioca", "Funk Mandrake", "Funk 150 BPM", "Brazilian Phonk"],
    countries: ["Brazil"],
  },
  {
    id: "caribbean-therapy",
    name: "Caribbean Therapy",
    screen: "CARIBBEAN",
    sounds: "Bouyon, Kompa, Soca, Shatta and Zouk.",
    genres: ["Bouyon", "Kompa", "Soca", "Shatta", "Zouk"],
    countries: [],
    region: "The Caribbean",
  },
  {
    id: "jamaican-therapy",
    name: "Jamaican Therapy",
    sounds: "Dancehall, Reggae and Bashment.",
    genres: ["Dancehall", "Reggae", "Bashment"],
    countries: ["Jamaica"],
  },
  {
    id: "soul-therapy",
    name: "Soul Therapy",
    screen: "SOUL",
    sounds: "Y2K R&B, Highlife, Neo Soul and calm Afrobeats.",
    genres: ["Y2K R&B", "Highlife", "Neo Soul", "Afrobeats"],
    countries: ["Ghana", "Nigeria", "United States"],
  },
  {
    id: "take-me-back-therapy",
    name: "Take Me Back Therapy",
    sounds: "Nostalgic African and diaspora music, particularly the 2010–2014 era.",
    genres: ["2010–2014", "Nostalgic African music", "Diaspora music"],
    countries: [],
    region: "African and diaspora",
  },
  {
    id: "uk-therapy",
    name: "UK Therapy",
    sounds: "UK Rap, Drill, Grime and Afroswing.",
    genres: ["UK Rap", "Drill", "Grime", "Afroswing"],
    countries: ["United Kingdom"],
  },
  {
    id: "us-therapy",
    name: "US Therapy",
    sounds: "Hip-Hop, Trap and American Black music.",
    genres: ["Hip-Hop", "Trap", "American Black music"],
    countries: ["United States"],
  },
  {
    id: "afro-europe-therapy",
    name: "Afro Europe Therapy",
    sounds: "African and Black diaspora music across European countries.",
    genres: ["African diaspora", "Black diaspora"],
    countries: [],
    region: "Europe",
  },
  {
    id: "made-in-germany",
    name: "Made in Germany",
    sounds: "Germany-based artists, DJs, dancers and creatives across every category.",
    genres: ["All categories"],
    countries: ["Germany"],
  },
];

export function communitySlug(community) {
  return community.slug || community.id;
}

export function getCommunity(id) {
  return (
    communities.find(
      (community) => community.id === id || community.slug === id || community.name === id,
    ) || null
  );
}

export function communityNames(ids) {
  const selected = new Set(ids);
  return communities
    .filter((community) => selected.has(community.id) || selected.has(community.slug))
    .map((community) => community.name);
}

export function soundLabel(community) {
  if (!community) {
    return "";
  }
  return community.screen || community.name;
}

export function communityLabel(value) {
  const community = getCommunity(value);
  if (!community) {
    return value;
  }
  return community.flag ? `${community.flag} ${community.name}` : community.name;
}

export function communityPlaces(community) {
  if (community.countries?.length) {
    return community.countries;
  }
  return community.region ? [community.region] : [];
}
