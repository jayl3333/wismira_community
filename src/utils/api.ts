/**
 * Generic data fetcher that switches between mock and API mode.
 *
 * Usage:
 *   const companies = await fetchData(() => MOCK_COMPANIES, "/companies");
 *
 * In mock mode, the first argument (sync function) is called directly.
 * In API mode, a GET request is made to the given endpoint.
 */

import { getDataMode, getApiBaseUrl } from "./env";

/** Fetch data — mock-mode returns sync mock; api-mode fetches from the network. */
export async function fetchData<T>(
  mockFn: () => T,
  endpoint: string,
): Promise<T> {
  const mode = getDataMode();
  if (mode === "mock") {
    return mockFn();
  }

  const base = getApiBaseUrl();
  const url = `${base}${endpoint}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
}

/** Submit data (POST) — mock mode logs to console; api-mode does a real POST. */
export async function postData<TBody, TResp>(
  body: TBody,
  endpoint: string,
): Promise<TResp> {
  const mode = getDataMode();
  if (mode === "mock") {
    console.log("[mock POST]", endpoint, body);
    return { success: true } as unknown as TResp;
  }

  const base = getApiBaseUrl();
  const url = `${base}${endpoint}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
}

/** Update data (PUT) — mock mode logs to console; api-mode does a real PUT. */
export async function putData<TBody, TResp>(
  body: TBody,
  endpoint: string,
): Promise<TResp> {
  const mode = getDataMode();
  if (mode === "mock") {
    console.log("[mock PUT]", endpoint, body);
    return { success: true } as unknown as TResp;
  }

  const base = getApiBaseUrl();
  const url = `${base}${endpoint}`;
  const res = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
}

/** Delete data (DELETE) — mock mode logs to console; api-mode does a real DELETE. */
export async function deleteData<TResp>(
  endpoint: string,
): Promise<TResp> {
  const mode = getDataMode();
  if (mode === "mock") {
    console.log("[mock DELETE]", endpoint);
    return { success: true } as unknown as TResp;
  }

  const base = getApiBaseUrl();
  const url = `${base}${endpoint}`;
  const res = await fetch(url, { method: "DELETE" });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
}
