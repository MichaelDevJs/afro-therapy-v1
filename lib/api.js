async function readJson(response) {
  let body = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }

  if (!response.ok || body.success === false) {
    const error = new Error(body.message || "Something went wrong. Please try again.");
    error.fields = body.errors || {};
    throw error;
  }

  return body;
}

export async function postJson(path, payload) {
  const response = await fetch(path, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return readJson(response);
}

export async function postForm(path, formData) {
  const response = await fetch(path, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });
  return readJson(response);
}
