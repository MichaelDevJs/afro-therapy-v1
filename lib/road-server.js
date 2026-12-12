function origin() {
  return (process.env.API_URL || "http://localhost:8080").replace(/\/$/, "");
}

async function readJson(path) {
  try {
    const response = await fetch(`${origin()}${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch {
    return null;
  }
}

export const voteNotice = "Voting shows demand. It does not guarantee that an artist will be booked.";
export const merchNotice = "A wristband is merchandise. It is not a ticket and does not reserve admission to the festival.";

export async function getRoadCampaign() {
  const body = await readJson("/api/v1/road/campaign");
  return body?.data || { open: false, rankingsVisible: false, notice: voteNotice };
}

export async function getRoadArtists(communityId) {
  const body = await readJson(`/api/v1/road/communities/${communityId}`);
  return body?.data || [];
}

export async function getRoadArtist(slug) {
  const body = await readJson(`/api/v1/road/artists/${slug}`);
  return body?.data || null;
}

export async function getFeaturedArtists() {
  const body = await readJson("/api/v1/road/featured");
  return body?.data || { open: false, artists: [], notice: voteNotice };
}

export async function getXrBots() {
  const body = await readJson("/api/v1/road/bots");
  return body?.data || [];
}

export async function getCityAsk(id) {
  const body = await readJson(`/api/v1/road/asks/${id}`);
  return body?.data || null;
}

export async function getLeaderboard() {
  const body = await readJson("/api/v1/road/leaderboard");
  return body?.data || [];
}

export async function getWristbands() {
  const body = await readJson("/api/v1/shop/products");
  return body?.data || [];
}
