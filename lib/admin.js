export async function adminRequest(path, token, options = {}) {
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(path, { ...options, headers });
  const type = response.headers.get("content-type") || "";
  if (!type.includes("application/json")) {
    if (!response.ok) {
      const error = new Error("The desk could not complete that request.");
      error.status = response.status;
      throw error;
    }
    return response;
  }
  const body = await response.json();
  if (!response.ok || body.success === false) {
    const error = new Error(body.message || "The desk could not complete that request.");
    error.fields = body.errors || {};
    error.status = response.status;
    throw error;
  }
  return body;
}
