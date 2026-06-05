// const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// /**
//  * Fetch wrapper standar
//  */
// export async function apiFetch(endpoint, options = {}) {
//   const response = await fetch(`${BASE_URL}${endpoint}`, {
//     headers: {
//       "Content-Type": "application/json",
//     },
//     ...options,
//   });

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(errorText || "API Error");
//   }

//   return response.json();
// }

import { getToken, clearAuth } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function apiFetch(path, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    clearAuth();
    window.location.href = "/login";
    return;
  }

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || `API error: ${response.status}`);
  }

  return response.json();
}