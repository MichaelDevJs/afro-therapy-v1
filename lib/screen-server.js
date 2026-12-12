function origin() {
  return (process.env.API_URL || "http://localhost:8080").replace(/\/$/, "");
}

export async function getScreen(channel) {
  try {
    const response = await fetch(`${origin()}/api/v1/screen/${channel}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) {
      return { channel, slides: [] };
    }
    const body = await response.json();
    return body?.data || { channel, slides: [] };
  } catch {
    return { channel, slides: [] };
  }
}
