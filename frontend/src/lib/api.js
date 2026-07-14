const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("adminToken");

const parseResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message = isJson ? data.message : "Request failed.";
    const error = new Error(message);
    error.status = response.status;
    error.code = isJson ? data.code : "REQUEST_FAILED";
    error.details = isJson ? data.details : undefined;
    throw error;
  }

  return data;
};

export const api = {
  async request(path, options = {}) {
    const token = getToken();
    const headers = new Headers(options.headers || {});

    if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers
    });

    return parseResponse(response);
  },

  get(path) {
    return this.request(path);
  },

  post(path, body) {
    return this.request(path, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body || {})
    });
  },

  put(path, body) {
    return this.request(path, {
      method: "PUT",
      body: JSON.stringify(body || {})
    });
  },

  delete(path) {
    return this.request(path, { method: "DELETE" });
  },

  async download(path) {
    const token = getToken();
    const headers = new Headers();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${API_URL}${path}`, { headers });
    if (!response.ok) {
      await parseResponse(response);
    }
    return response.blob();
  }
};
