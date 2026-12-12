export const dynamic = "force-dynamic";

const HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailers",
  "transfer-encoding",
  "upgrade",
  "host",
]);

function apiBase() {
  return (process.env.API_URL || "http://localhost:8080").replace(/\/$/, "");
}

async function proxy(request, { params }) {
  const { path } = await params;
  const target = new URL(`${apiBase()}/api/${path.join("/")}`);
  target.search = new URL(request.url).search;
  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (!HOP.has(key.toLowerCase())) {
      headers.set(key, value);
    }
  });
  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      duplex: "half",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const outgoing = new Headers();
    response.headers.forEach((value, key) => {
      if (!HOP.has(key.toLowerCase())) {
        outgoing.set(key, value);
      }
    });
    return new Response(response.body, { status: response.status, headers: outgoing });
  } catch {
    return Response.json(
      {
        success: false,
        message: "The API is not reachable. Set API_URL on this site to the API address and make sure the API is running.",
        code: 503,
      },
      { status: 503 }
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
export const HEAD = proxy;
