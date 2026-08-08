/**
 * Environment configuration for API / Mock mode switching.
 *
 * In dev mode, the app reads mock data directly from TypeScript modules.
 * In production, it would call a real backend API.
 *
 * The mode is controlled by the Vite env variable VITE_DATA_MODE.
 * Defaults to "mock" when not set.
 */

export type DataMode = "mock" | "api";

/** Resolve the current data mode from environment. */
export function getDataMode(): DataMode {
  const mode = import.meta.env.VITE_DATA_MODE as string | undefined;
  if (mode === "api") return "api";
  return "mock";
}

/** Base URL for API requests (only used when mode === "api"). */
export function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL as string ?? "/api/v1";
}

/** Whether the current environment is development. */
export function isDev(): boolean {
  return import.meta.env.DEV;
}

/** Whether the current environment is production. */
export function isProd(): boolean {
  return import.meta.env.PROD;
}
