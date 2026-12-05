import { setTimeout as sleep } from "node:timers/promises";

// Retry transient network failures. Callers validate HTTP responses separately.
export async function fetchWithRetry(resource, options = {}, attempts = 5) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fetch(resource, { ...options, signal: AbortSignal.timeout(15_000) });
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await sleep(attempt * 1000);
    }
  }
  throw lastError;
}
