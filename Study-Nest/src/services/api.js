const BASE_URL = "http://localhost:8080/api";

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.text();

  if (!response.ok) {
    throw new Error(data || "API request failed");
  }

  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
}
