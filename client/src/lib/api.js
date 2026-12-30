/** Small fetch wrapper for the Express API. */

export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message);
    this.status = status;
    this.fields = fields || null;
  }
}

async function request(method, url, { body, token, keepalive } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`/api${url}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      keepalive, // lets a request finish even if the visitor leaves the page
    });
  } catch {
    throw new ApiError("Can't reach the server. Please check your connection, or call us.", 0);
  }

  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error || "Something went wrong.", res.status, data.fields);
  return data;
}

export const api = {
  get: (url, opts) => request("GET", url, opts),
  post: (url, body, opts) => request("POST", url, { ...opts, body }),
  patch: (url, body, opts) => request("PATCH", url, { ...opts, body }),
  del: (url, opts) => request("DELETE", url, opts),
};
