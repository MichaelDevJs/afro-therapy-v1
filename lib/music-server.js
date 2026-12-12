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
    console.error("Music catalogue is unavailable");
    return null;
  }
}

export async function getPlaylists() {
  const body = await readJson("/api/v1/music/playlists");
  return body?.data || [];
}

export async function getSessions() {
  const body = await readJson("/api/v1/music/sessions");
  return body?.data || [];
}

export async function getCommunityMusic(communityId) {
  const body = await readJson(`/api/v1/music/communities/${communityId}`);
  return {
    playlists: body?.data?.playlists || [],
    sessions: body?.data?.sessions || [],
    artists: body?.data?.artists || [],
    djs: body?.data?.djs || [],
  };
}
