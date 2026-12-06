export const communities = [
  {
    id: "west-therapy",
    name: "West Therapy",
    sounds: "Afrobeats, Afropop, Street Pop and Ghanaian/Nigerian sounds.",
  },
  {
    id: "south-therapy",
    name: "South Therapy",
    sounds: "Amapiano, Sgija and Private School Piano.",
  },
  {
    id: "east-therapy",
    name: "East Therapy",
    sounds: "Bongo Flava, Gengetone, Arbantone and East African sounds.",
  },
  {
    id: "afro-electronic-therapy",
    name: "Afro Electronic Therapy",
    sounds: "Afro House, Afro Tech, Gqom and 3-Step.",
  },
  {
    id: "francophone-therapy",
    name: "Francophone Therapy",
    sounds: "Congolese, Ivorian and French diaspora sounds, Ndombolo and Coupé-Décalé.",
  },
  {
    id: "lusophone-therapy",
    name: "Lusophone Therapy",
    sounds: "Kuduro, Semba, Kizomba and Portuguese-speaking African sounds.",
  },
  {
    id: "brasil-therapy",
    slug: "brasil-therapy",
    name: "BRASIL THERAPY",
    flag: "🇧🇷",
    sounds: "Baile Funk, Funk Carioca, Funk Mandrake, Funk 150 BPM, Brazilian Phonk and Afro-Brazilian sounds.",
    description: "From Rio to Berlin — celebrating Brazilian funk, Afro-Brazilian culture and the Brazilian diaspora across Europe.",
  },
  {
    id: "caribbean-therapy",
    name: "Caribbean Therapy",
    sounds: "Bouyon, Kompa, Soca, Shatta and Zouk.",
  },
  {
    id: "jamaican-therapy",
    name: "Jamaican Therapy",
    sounds: "Dancehall, Reggae and Bashment.",
  },
  {
    id: "soul-therapy",
    name: "Soul Therapy",
    sounds: "Y2K R&B, Highlife, Neo Soul and calm Afrobeats.",
  },
  {
    id: "take-me-back-therapy",
    name: "Take Me Back Therapy",
    sounds: "Nostalgic African and diaspora music, particularly the 2010–2014 era.",
  },
  {
    id: "uk-therapy",
    name: "UK Therapy",
    sounds: "UK Rap, Drill, Grime and Afroswing.",
  },
  {
    id: "us-therapy",
    name: "US Therapy",
    sounds: "Hip-Hop, Trap and American Black music.",
  },
  {
    id: "afro-europe-therapy",
    name: "Afro Europe Therapy",
    sounds: "African and Black diaspora music across European countries.",
  },
  {
    id: "made-in-germany",
    name: "Made in Germany",
    sounds: "Germany-based artists, DJs, dancers and creatives across every category.",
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

export function communityLabel(value) {
  const community = getCommunity(value);
  if (!community) {
    return value;
  }
  return community.flag ? `${community.flag} ${community.name}` : community.name;
}
